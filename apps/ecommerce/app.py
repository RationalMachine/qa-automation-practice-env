"""
E-commerce Application for QA Automation Practice
Flask-based e-commerce site with full shopping cart and checkout functionality
"""

import os
import time
from decimal import Decimal
from functools import wraps
import psycopg2
from psycopg2.extras import RealDictCursor
import bcrypt
from flask import Flask, render_template, request, redirect, url_for, session, flash, jsonify
from dotenv import load_dotenv

load_dotenv()

app = Flask(__name__)
app.secret_key = os.getenv('SECRET_KEY', 'dev-secret-key-change-in-production')

# Database configuration
DATABASE_URL = os.getenv('DATABASE_URL', 'postgresql://testuser:testpass@localhost:5432/ecommerce')

def get_db_connection():
    """Create database connection"""
    try:
        conn = psycopg2.connect(DATABASE_URL)
        return conn
    except Exception as e:
        print(f"Database connection error: {e}")
        return None

def login_required(f):
    """Decorator to require login for routes"""
    @wraps(f)
    def decorated_function(*args, **kwargs):
        if 'user_id' not in session:
            flash('Please login to access this page', 'error')
            return redirect(url_for('login'))
        return f(*args, **kwargs)
    return decorated_function

# ==================== PUBLIC ROUTES ====================

@app.route('/')
def index():
    """Home page with featured products"""
    conn = get_db_connection()
    if not conn:
        flash('Database connection error', 'error')
        return render_template('index.html', products=[])

    try:
        cursor = conn.cursor(cursor_factory=RealDictCursor)
        # Get 8 random products with stock
        cursor.execute("""
            SELECT p.*, c.name as category_name
            FROM products p
            LEFT JOIN categories c ON p.category_id = c.id
            WHERE p.stock > 0
            ORDER BY RANDOM()
            LIMIT 8
        """)
        products = cursor.fetchall()
        cursor.close()
        conn.close()
        return render_template('index.html', products=products)
    except Exception as e:
        print(f"Error: {e}")
        flash('Error loading products', 'error')
        return render_template('index.html', products=[])

@app.route('/products')
def products():
    """Product catalog with filtering, sorting, and search"""
    conn = get_db_connection()
    if not conn:
        flash('Database connection error', 'error')
        return render_template('products.html', products=[], categories=[])

    try:
        cursor = conn.cursor(cursor_factory=RealDictCursor)

        # Get all categories
        cursor.execute("SELECT * FROM categories ORDER BY name")
        categories = cursor.fetchall()

        # Get filter parameters
        category_id = request.args.get('category', type=int)
        sort_by = request.args.get('sort', 'name')
        search = request.args.get('search', '').strip()

        # Build query
        query = """
            SELECT p.*, c.name as category_name
            FROM products p
            LEFT JOIN categories c ON p.category_id = c.id
            WHERE 1=1
        """
        params = []

        if category_id:
            query += " AND p.category_id = %s"
            params.append(category_id)

        if search:
            query += " AND (p.name ILIKE %s OR p.description ILIKE %s)"
            search_param = f"%{search}%"
            params.extend([search_param, search_param])

        # Add sorting
        sort_column = 'p.name'
        if sort_by == 'price_asc':
            sort_column = 'p.price ASC'
        elif sort_by == 'price_desc':
            sort_column = 'p.price DESC'
        elif sort_by == 'newest':
            sort_column = 'p.created_at DESC'

        query += f" ORDER BY {sort_column}"

        cursor.execute(query, params)
        product_list = cursor.fetchall()

        cursor.close()
        conn.close()

        return render_template('products.html',
                             products=product_list,
                             categories=categories,
                             selected_category=category_id,
                             selected_sort=sort_by,
                             search_query=search)
    except Exception as e:
        print(f"Error: {e}")
        flash('Error loading products', 'error')
        return render_template('products.html', products=[], categories=[])

@app.route('/product/<int:product_id>')
def product_detail(product_id):
    """Individual product detail page"""
    conn = get_db_connection()
    if not conn:
        flash('Database connection error', 'error')
        return redirect(url_for('products'))

    try:
        cursor = conn.cursor(cursor_factory=RealDictCursor)
        cursor.execute("""
            SELECT p.*, c.name as category_name
            FROM products p
            LEFT JOIN categories c ON p.category_id = c.id
            WHERE p.id = %s
        """, (product_id,))
        product = cursor.fetchone()
        cursor.close()
        conn.close()

        if not product:
            flash('Product not found', 'error')
            return redirect(url_for('products'))

        return render_template('product_detail.html', product=product)
    except Exception as e:
        print(f"Error: {e}")
        flash('Error loading product', 'error')
        return redirect(url_for('products'))

@app.route('/login', methods=['GET', 'POST'])
def login():
    """Login page"""
    if request.method == 'POST':
        username = request.form.get('username', '').strip()
        password = request.form.get('password', '')

        if not username or not password:
            flash('Please enter both username and password', 'error')
            return render_template('login.html')

        # Simulated 1-second delay
        time.sleep(1)

        conn = get_db_connection()
        if not conn:
            flash('Database connection error', 'error')
            return render_template('login.html')

        try:
            cursor = conn.cursor(cursor_factory=RealDictCursor)
            cursor.execute("SELECT * FROM users WHERE username = %s", (username,))
            user = cursor.fetchone()
            cursor.close()
            conn.close()

            if user and bcrypt.checkpw(password.encode('utf-8'), user['password_hash'].encode('utf-8')):
                session['user_id'] = user['id']
                session['username'] = user['username']
                flash('Login successful!', 'success')
                return redirect(url_for('dashboard'))
            else:
                flash('Invalid username or password', 'error')
                return render_template('login.html')
        except Exception as e:
            print(f"Login error: {e}")
            flash('Login error occurred', 'error')
            return render_template('login.html')

    return render_template('login.html')

@app.route('/register', methods=['GET', 'POST'])
def register():
    """Registration page"""
    if request.method == 'POST':
        username = request.form.get('username', '').strip()
        email = request.form.get('email', '').strip()
        password = request.form.get('password', '')
        confirm_password = request.form.get('confirm_password', '')

        # Validation
        if not username or not email or not password:
            flash('All fields are required', 'error')
            return render_template('register.html')

        if password != confirm_password:
            flash('Passwords do not match', 'error')
            return render_template('register.html')

        if len(password) < 6:
            flash('Password must be at least 6 characters', 'error')
            return render_template('register.html')

        # Hash password
        password_hash = bcrypt.hashpw(password.encode('utf-8'), bcrypt.gensalt()).decode('utf-8')

        conn = get_db_connection()
        if not conn:
            flash('Database connection error', 'error')
            return render_template('register.html')

        try:
            cursor = conn.cursor()
            cursor.execute("""
                INSERT INTO users (username, email, password_hash)
                VALUES (%s, %s, %s)
                RETURNING id
            """, (username, email, password_hash))
            user_id = cursor.fetchone()[0]
            conn.commit()
            cursor.close()
            conn.close()

            # Auto-login after registration
            session['user_id'] = user_id
            session['username'] = username
            flash('Registration successful! Welcome!', 'success')
            return redirect(url_for('dashboard'))
        except psycopg2.IntegrityError:
            conn.rollback()
            flash('Username or email already exists', 'error')
            return render_template('register.html')
        except Exception as e:
            print(f"Registration error: {e}")
            flash('Registration error occurred', 'error')
            return render_template('register.html')

    return render_template('register.html')

@app.route('/logout')
def logout():
    """Logout"""
    session.clear()
    flash('You have been logged out', 'success')
    return redirect(url_for('index'))

# ==================== PROTECTED ROUTES ====================

@app.route('/cart')
@login_required
def cart():
    """Shopping cart page"""
    conn = get_db_connection()
    if not conn:
        flash('Database connection error', 'error')
        return render_template('cart.html', cart_items=[], total=0)

    try:
        cursor = conn.cursor(cursor_factory=RealDictCursor)
        cursor.execute("""
            SELECT c.*, p.name, p.price, p.image_url, p.stock,
                   (c.quantity * p.price) as subtotal
            FROM cart c
            JOIN products p ON c.product_id = p.id
            WHERE c.user_id = %s
        """, (session['user_id'],))
        cart_items = cursor.fetchall()
        cursor.close()
        conn.close()

        total = sum(item['subtotal'] for item in cart_items)

        return render_template('cart.html', cart_items=cart_items, total=total)
    except Exception as e:
        print(f"Error: {e}")
        flash('Error loading cart', 'error')
        return render_template('cart.html', cart_items=[], total=0)

@app.route('/api/cart', methods=['POST'])
@login_required
def add_to_cart():
    """Add item to cart (AJAX endpoint)"""
    data = request.get_json()
    product_id = data.get('product_id')
    quantity = data.get('quantity', 1)

    if not product_id:
        return jsonify({'error': 'Product ID required'}), 400

    conn = get_db_connection()
    if not conn:
        return jsonify({'error': 'Database connection error'}), 500

    try:
        cursor = conn.cursor()

        # Check product stock
        cursor.execute("SELECT stock FROM products WHERE id = %s", (product_id,))
        result = cursor.fetchone()
        if not result or result[0] < quantity:
            return jsonify({'error': 'Insufficient stock'}), 400

        # Add to cart or update quantity
        cursor.execute("""
            INSERT INTO cart (user_id, product_id, quantity)
            VALUES (%s, %s, %s)
            ON CONFLICT (user_id, product_id)
            DO UPDATE SET quantity = cart.quantity + EXCLUDED.quantity
        """, (session['user_id'], product_id, quantity))

        conn.commit()
        cursor.close()
        conn.close()

        return jsonify({'message': 'Added to cart', 'success': True}), 200
    except Exception as e:
        print(f"Error: {e}")
        return jsonify({'error': 'Error adding to cart'}), 500

@app.route('/api/cart/<int:cart_id>', methods=['PUT'])
@login_required
def update_cart_item(cart_id):
    """Update cart item quantity"""
    data = request.get_json()
    quantity = data.get('quantity', 1)

    if quantity < 1:
        return jsonify({'error': 'Quantity must be at least 1'}), 400

    conn = get_db_connection()
    if not conn:
        return jsonify({'error': 'Database connection error'}), 500

    try:
        cursor = conn.cursor()
        cursor.execute("""
            UPDATE cart
            SET quantity = %s
            WHERE id = %s AND user_id = %s
        """, (quantity, cart_id, session['user_id']))
        conn.commit()
        cursor.close()
        conn.close()

        return jsonify({'message': 'Cart updated', 'success': True}), 200
    except Exception as e:
        print(f"Error: {e}")
        return jsonify({'error': 'Error updating cart'}), 500

@app.route('/api/cart/<int:cart_id>', methods=['DELETE'])
@login_required
def remove_from_cart(cart_id):
    """Remove item from cart"""
    conn = get_db_connection()
    if not conn:
        return jsonify({'error': 'Database connection error'}), 500

    try:
        cursor = conn.cursor()
        cursor.execute("""
            DELETE FROM cart
            WHERE id = %s AND user_id = %s
        """, (cart_id, session['user_id']))
        conn.commit()
        cursor.close()
        conn.close()

        return jsonify({'message': 'Item removed', 'success': True}), 200
    except Exception as e:
        print(f"Error: {e}")
        return jsonify({'error': 'Error removing item'}), 500

@app.route('/checkout', methods=['GET', 'POST'])
@login_required
def checkout():
    """Checkout page with multi-step process"""
    if request.method == 'POST':
        shipping_address = request.form.get('shipping_address', '').strip()

        if not shipping_address:
            flash('Shipping address is required', 'error')
            return redirect(url_for('checkout'))

        # Simulated 2-second delay for order processing
        time.sleep(2)

        conn = get_db_connection()
        if not conn:
            flash('Database connection error', 'error')
            return redirect(url_for('checkout'))

        try:
            cursor = conn.cursor(cursor_factory=RealDictCursor)

            # Get cart items
            cursor.execute("""
                SELECT c.*, p.price
                FROM cart c
                JOIN products p ON c.product_id = p.id
                WHERE c.user_id = %s
            """, (session['user_id'],))
            cart_items = cursor.fetchall()

            if not cart_items:
                flash('Your cart is empty', 'error')
                return redirect(url_for('cart'))

            # Calculate total
            total = sum(item['quantity'] * item['price'] for item in cart_items)

            # Create order
            cursor.execute("""
                INSERT INTO orders (user_id, total, status, shipping_address)
                VALUES (%s, %s, %s, %s)
                RETURNING id
            """, (session['user_id'], total, 'pending', shipping_address))
            order_id = cursor.fetchone()['id']

            # Create order items
            for item in cart_items:
                cursor.execute("""
                    INSERT INTO order_items (order_id, product_id, quantity, price)
                    VALUES (%s, %s, %s, %s)
                """, (order_id, item['product_id'], item['quantity'], item['price']))

                # Update product stock
                cursor.execute("""
                    UPDATE products
                    SET stock = stock - %s
                    WHERE id = %s
                """, (item['quantity'], item['product_id']))

            # Clear cart
            cursor.execute("DELETE FROM cart WHERE user_id = %s", (session['user_id'],))

            conn.commit()
            cursor.close()
            conn.close()

            flash(f'Order #{order_id} placed successfully!', 'success')
            return redirect(url_for('dashboard'))
        except Exception as e:
            conn.rollback()
            print(f"Checkout error: {e}")
            flash('Error processing order', 'error')
            return redirect(url_for('checkout'))

    # GET request - show checkout form
    conn = get_db_connection()
    if not conn:
        flash('Database connection error', 'error')
        return redirect(url_for('cart'))

    try:
        cursor = conn.cursor(cursor_factory=RealDictCursor)
        cursor.execute("""
            SELECT c.*, p.name, p.price, (c.quantity * p.price) as subtotal
            FROM cart c
            JOIN products p ON c.product_id = p.id
            WHERE c.user_id = %s
        """, (session['user_id'],))
        cart_items = cursor.fetchall()
        cursor.close()
        conn.close()

        if not cart_items:
            flash('Your cart is empty', 'error')
            return redirect(url_for('cart'))

        total = sum(item['subtotal'] for item in cart_items)

        return render_template('checkout.html', cart_items=cart_items, total=total)
    except Exception as e:
        print(f"Error: {e}")
        flash('Error loading checkout', 'error')
        return redirect(url_for('cart'))

@app.route('/dashboard')
@login_required
def dashboard():
    """User dashboard with order history"""
    conn = get_db_connection()
    if not conn:
        flash('Database connection error', 'error')
        return render_template('dashboard.html', orders=[])

    try:
        cursor = conn.cursor(cursor_factory=RealDictCursor)
        cursor.execute("""
            SELECT o.*, COUNT(oi.id) as item_count
            FROM orders o
            LEFT JOIN order_items oi ON o.id = oi.order_id
            WHERE o.user_id = %s
            GROUP BY o.id
            ORDER BY o.created_at DESC
        """, (session['user_id'],))
        orders = cursor.fetchall()
        cursor.close()
        conn.close()

        return render_template('dashboard.html', orders=orders)
    except Exception as e:
        print(f"Error: {e}")
        flash('Error loading dashboard', 'error')
        return render_template('dashboard.html', orders=[])

# ==================== UTILITY ROUTES ====================

@app.route('/health')
def health():
    """Health check endpoint"""
    conn = get_db_connection()
    if not conn:
        return jsonify({'status': 'unhealthy', 'database': 'disconnected'}), 503

    try:
        cursor = conn.cursor()
        cursor.execute("SELECT 1")
        cursor.close()
        conn.close()
        return jsonify({'status': 'healthy', 'database': 'connected'}), 200
    except Exception as e:
        return jsonify({'status': 'unhealthy', 'error': str(e)}), 503

# ==================== ERROR HANDLERS ====================

@app.errorhandler(404)
def not_found(e):
    return render_template('index.html'), 404

@app.errorhandler(500)
def server_error(e):
    return jsonify({'error': 'Internal server error'}), 500

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=3001, debug=True)
