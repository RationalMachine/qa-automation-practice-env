// QA Automation Practice Environment
// MongoDB Database Initialization Script
// Database: cruddb

// Switch to cruddb database
db = db.getSiblingDB('cruddb');

// Create items collection with schema validation
db.createCollection("items", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["id", "name", "price"],
      properties: {
        id: {
          bsonType: "string",
          description: "Unique identifier - required"
        },
        name: {
          bsonType: "string",
          minLength: 1,
          maxLength: 200,
          description: "Item name - required, 1-200 characters"
        },
        description: {
          bsonType: "string",
          maxLength: 1000,
          description: "Item description - max 1000 characters"
        },
        price: {
          bsonType: "number",
          minimum: 0,
          description: "Item price - required, must be >= 0"
        },
        category: {
          bsonType: "string",
          description: "Item category"
        },
        stock: {
          bsonType: "int",
          minimum: 0,
          description: "Stock quantity - must be >= 0"
        },
        tags: {
          bsonType: "array",
          items: {
            bsonType: "string"
          },
          description: "Array of tag strings"
        },
        metadata: {
          bsonType: "object",
          description: "Additional metadata object"
        },
        createdAt: {
          bsonType: "date",
          description: "Creation timestamp"
        },
        updatedAt: {
          bsonType: "date",
          description: "Last update timestamp"
        }
      }
    }
  }
});

// Create indexes
db.items.createIndex({ id: 1 }, { unique: true });
db.items.createIndex({ category: 1 });
db.items.createIndex({ price: 1 });
db.items.createIndex({ name: "text", description: "text" });
db.items.createIndex({ createdAt: -1 });

// Insert 100 sample items across 5 categories
const categories = ['Electronics', 'Books', 'Clothing', 'Home', 'Sports'];

const items = [
  // Electronics (20 items)
  { id: 'item-001', name: 'Wireless Keyboard', description: 'Ergonomic wireless keyboard with long battery life', price: 45.99, category: 'Electronics', stock: 35, tags: ['wireless', 'keyboard', 'office'], metadata: { brand: 'TechPro', warranty: '2 years' }, createdAt: new Date(), updatedAt: new Date() },
  { id: 'item-002', name: 'Gaming Mouse', description: 'RGB gaming mouse with programmable buttons', price: 59.99, category: 'Electronics', stock: 28, tags: ['gaming', 'mouse', 'rgb'], metadata: { brand: 'GameGear', dpi: '16000' }, createdAt: new Date(), updatedAt: new Date() },
  { id: 'item-003', name: 'USB Hub 7-Port', description: '7-port powered USB 3.0 hub', price: 24.99, category: 'Electronics', stock: 50, tags: ['usb', 'hub', 'accessory'], metadata: { brand: 'ConnectPlus', ports: 7 }, createdAt: new Date(), updatedAt: new Date() },
  { id: 'item-004', name: 'Monitor 27-inch', description: '27-inch 4K UHD monitor with HDR', price: 399.99, category: 'Electronics', stock: 12, tags: ['monitor', '4k', 'display'], metadata: { brand: 'ViewPro', resolution: '3840x2160' }, createdAt: new Date(), updatedAt: new Date() },
  { id: 'item-005', name: 'Wireless Earbuds', description: 'True wireless earbuds with charging case', price: 79.99, category: 'Electronics', stock: 40, tags: ['wireless', 'earbuds', 'audio'], metadata: { brand: 'SoundMax', batteryLife: '24 hours' }, createdAt: new Date(), updatedAt: new Date() },
  { id: 'item-006', name: 'Portable Charger 20000mAh', description: 'High-capacity power bank with fast charging', price: 34.99, category: 'Electronics', stock: 60, tags: ['charger', 'powerbank', 'portable'], metadata: { brand: 'PowerPlus', capacity: '20000mAh' }, createdAt: new Date(), updatedAt: new Date() },
  { id: 'item-007', name: 'HDMI Cable 10ft', description: 'High-speed HDMI 2.1 cable supports 8K', price: 15.99, category: 'Electronics', stock: 100, tags: ['hdmi', 'cable', 'accessory'], metadata: { brand: 'CableKing', length: '10 feet' }, createdAt: new Date(), updatedAt: new Date() },
  { id: 'item-008', name: 'Graphics Tablet', description: 'Digital drawing tablet with pressure sensitivity', price: 149.99, category: 'Electronics', stock: 8, tags: ['tablet', 'drawing', 'design'], metadata: { brand: 'ArtPro', pressureLevels: 8192 }, createdAt: new Date(), updatedAt: new Date() },
  { id: 'item-009', name: 'Network Switch 8-Port', description: 'Gigabit ethernet switch for home network', price: 29.99, category: 'Electronics', stock: 25, tags: ['network', 'switch', 'ethernet'], metadata: { brand: 'NetGear', speed: '1000Mbps' }, createdAt: new Date(), updatedAt: new Date() },
  { id: 'item-010', name: 'Laptop Stand', description: 'Adjustable aluminum laptop stand', price: 39.99, category: 'Electronics', stock: 45, tags: ['laptop', 'stand', 'accessory'], metadata: { brand: 'DeskPro', material: 'aluminum' }, createdAt: new Date(), updatedAt: new Date() },
  { id: 'item-011', name: 'Wireless Adapter', description: 'USB WiFi adapter with antenna', price: 19.99, category: 'Electronics', stock: 55, tags: ['wifi', 'adapter', 'wireless'], metadata: { brand: 'NetLink', speed: '600Mbps' }, createdAt: new Date(), updatedAt: new Date() },
  { id: 'item-012', name: 'Desk Lamp LED', description: 'Adjustable LED desk lamp with USB charging', price: 32.99, category: 'Electronics', stock: 30, tags: ['lamp', 'led', 'desk'], metadata: { brand: 'BrightLight', colorTemp: 'adjustable' }, createdAt: new Date(), updatedAt: new Date() },
  { id: 'item-013', name: 'Webcam 1080p', description: 'Full HD webcam with built-in microphone', price: 49.99, category: 'Electronics', stock: 22, tags: ['webcam', 'camera', 'streaming'], metadata: { brand: 'CamPro', resolution: '1080p' }, createdAt: new Date(), updatedAt: new Date() },
  { id: 'item-014', name: 'External Hard Drive 2TB', description: 'Portable external HDD with USB 3.0', price: 79.99, category: 'Electronics', stock: 35, tags: ['storage', 'hdd', 'external'], metadata: { brand: 'DataStore', capacity: '2TB' }, createdAt: new Date(), updatedAt: new Date() },
  { id: 'item-015', name: 'SD Card 128GB', description: 'High-speed microSD card with adapter', price: 22.99, category: 'Electronics', stock: 80, tags: ['sdcard', 'storage', 'memory'], metadata: { brand: 'MemoryMax', capacity: '128GB' }, createdAt: new Date(), updatedAt: new Date() },
  { id: 'item-016', name: 'Phone Holder Car Mount', description: 'Magnetic car mount for smartphones', price: 14.99, category: 'Electronics', stock: 65, tags: ['phone', 'mount', 'car'], metadata: { brand: 'AutoTech', type: 'magnetic' }, createdAt: new Date(), updatedAt: new Date() },
  { id: 'item-017', name: 'Smart Plug WiFi', description: 'WiFi-enabled smart plug with app control', price: 19.99, category: 'Electronics', stock: 50, tags: ['smart', 'plug', 'wifi'], metadata: { brand: 'SmartHome', voltage: '120V' }, createdAt: new Date(), updatedAt: new Date() },
  { id: 'item-018', name: 'Cable Organizer Set', description: 'Set of 5 cable management clips', price: 9.99, category: 'Electronics', stock: 90, tags: ['organizer', 'cable', 'accessory'], metadata: { brand: 'NeatDesk', quantity: 5 }, createdAt: new Date(), updatedAt: new Date() },
  { id: 'item-019', name: 'Surge Protector 6-Outlet', description: 'Power strip with surge protection', price: 24.99, category: 'Electronics', stock: 42, tags: ['surge', 'power', 'protector'], metadata: { brand: 'PowerSafe', outlets: 6 }, createdAt: new Date(), updatedAt: new Date() },
  { id: 'item-020', name: 'Bluetooth Adapter', description: 'USB Bluetooth 5.0 adapter for PC', price: 12.99, category: 'Electronics', stock: 70, tags: ['bluetooth', 'adapter', 'wireless'], metadata: { brand: 'BlueTech', version: '5.0' }, createdAt: new Date(), updatedAt: new Date() },

  // Books (20 items)
  { id: 'item-021', name: 'Introduction to Algorithms', description: 'Comprehensive guide to algorithms and data structures', price: 65.99, category: 'Books', stock: 18, tags: ['algorithms', 'computer-science', 'textbook'], metadata: { author: 'Cormen et al.', pages: 1312 }, createdAt: new Date(), updatedAt: new Date() },
  { id: 'item-022', name: 'Design Patterns', description: 'Elements of reusable object-oriented software', price: 54.99, category: 'Books', stock: 22, tags: ['design', 'patterns', 'programming'], metadata: { author: 'Gang of Four', pages: 395 }, createdAt: new Date(), updatedAt: new Date() },
  { id: 'item-023', name: 'Refactoring', description: 'Improving the design of existing code', price: 49.99, category: 'Books', stock: 25, tags: ['refactoring', 'programming', 'best-practices'], metadata: { author: 'Martin Fowler', pages: 448 }, createdAt: new Date(), updatedAt: new Date() },
  { id: 'item-024', name: 'The Pragmatic Programmer', description: 'Your journey to mastery', price: 44.99, category: 'Books', stock: 30, tags: ['programming', 'software-development', 'career'], metadata: { author: 'Hunt & Thomas', pages: 352 }, createdAt: new Date(), updatedAt: new Date() },
  { id: 'item-025', name: 'Cracking the Coding Interview', description: '189 programming questions and solutions', price: 39.99, category: 'Books', stock: 35, tags: ['interview', 'programming', 'career'], metadata: { author: 'Gayle McDowell', pages: 687 }, createdAt: new Date(), updatedAt: new Date() },
  { id: 'item-026', name: 'Head First Design Patterns', description: 'A brain-friendly guide to design patterns', price: 47.99, category: 'Books', stock: 20, tags: ['design', 'patterns', 'learning'], metadata: { author: 'Freeman & Robson', pages: 694 }, createdAt: new Date(), updatedAt: new Date() },
  { id: 'item-027', name: 'Effective Java', description: 'Best practices for Java programming', price: 52.99, category: 'Books', stock: 28, tags: ['java', 'programming', 'best-practices'], metadata: { author: 'Joshua Bloch', pages: 412 }, createdAt: new Date(), updatedAt: new Date() },
  { id: 'item-028', name: 'Python Crash Course', description: 'A hands-on introduction to programming', price: 32.99, category: 'Books', stock: 40, tags: ['python', 'programming', 'beginner'], metadata: { author: 'Eric Matthes', pages: 544 }, createdAt: new Date(), updatedAt: new Date() },
  { id: 'item-029', name: 'Learning SQL', description: 'Master SQL fundamentals', price: 38.99, category: 'Books', stock: 26, tags: ['sql', 'database', 'learning'], metadata: { author: 'Alan Beaulieu', pages: 336 }, createdAt: new Date(), updatedAt: new Date() },
  { id: 'item-030', name: 'Git Pro', description: 'Everything you need to know about Git', price: 35.99, category: 'Books', stock: 32, tags: ['git', 'version-control', 'development'], metadata: { author: 'Scott Chacon', pages: 456 }, createdAt: new Date(), updatedAt: new Date() },
  { id: 'item-031', name: 'Continuous Delivery', description: 'Reliable software releases through automation', price: 56.99, category: 'Books', stock: 15, tags: ['devops', 'ci-cd', 'automation'], metadata: { author: 'Humble & Farley', pages: 512 }, createdAt: new Date(), updatedAt: new Date() },
  { id: 'item-032', name: 'Site Reliability Engineering', description: 'How Google runs production systems', price: 48.99, category: 'Books', stock: 19, tags: ['sre', 'devops', 'operations'], metadata: { author: 'Google SRE', pages: 550 }, createdAt: new Date(), updatedAt: new Date() },
  { id: 'item-033', name: 'Kubernetes in Action', description: 'Deploy and manage containerized applications', price: 54.99, category: 'Books', stock: 14, tags: ['kubernetes', 'containers', 'devops'], metadata: { author: 'Marko Luksa', pages: 624 }, createdAt: new Date(), updatedAt: new Date() },
  { id: 'item-034', name: 'Microservices Patterns', description: 'Building scalable applications', price: 59.99, category: 'Books', stock: 12, tags: ['microservices', 'architecture', 'patterns'], metadata: { author: 'Chris Richardson', pages: 488 }, createdAt: new Date(), updatedAt: new Date() },
  { id: 'item-035', name: 'Web Application Security', description: 'A beginners guide to security', price: 42.99, category: 'Books', stock: 24, tags: ['security', 'web', 'hacking'], metadata: { author: 'Andrew Hoffman', pages: 384 }, createdAt: new Date(), updatedAt: new Date() },
  { id: 'item-036', name: 'RESTful Web APIs', description: 'Designing web APIs for the modern web', price: 44.99, category: 'Books', stock: 21, tags: ['rest', 'api', 'web-services'], metadata: { author: 'Leonard Richardson', pages: 408 }, createdAt: new Date(), updatedAt: new Date() },
  { id: 'item-037', name: 'Test-Driven Development', description: 'By example with Python', price: 41.99, category: 'Books', stock: 27, tags: ['tdd', 'testing', 'python'], metadata: { author: 'Harry Percival', pages: 432 }, createdAt: new Date(), updatedAt: new Date() },
  { id: 'item-038', name: 'Grokking Algorithms', description: 'An illustrated guide for programmers', price: 36.99, category: 'Books', stock: 33, tags: ['algorithms', 'programming', 'learning'], metadata: { author: 'Aditya Bhargava', pages: 256 }, createdAt: new Date(), updatedAt: new Date() },
  { id: 'item-039', name: 'Building Microservices', description: 'Designing fine-grained systems', price: 51.99, category: 'Books', stock: 16, tags: ['microservices', 'architecture', 'design'], metadata: { author: 'Sam Newman', pages: 368 }, createdAt: new Date(), updatedAt: new Date() },
  { id: 'item-040', name: 'The Phoenix Project', description: 'A novel about IT and DevOps', price: 29.99, category: 'Books', stock: 38, tags: ['devops', 'novel', 'it'], metadata: { author: 'Kim et al.', pages: 432 }, createdAt: new Date(), updatedAt: new Date() },

  // Clothing (20 items)
  { id: 'item-041', name: 'Tech T-Shirt Black', description: 'Comfortable cotton t-shirt with tech logo', price: 24.99, category: 'Clothing', stock: 55, tags: ['tshirt', 'cotton', 'casual'], metadata: { size: 'M', material: 'cotton' }, createdAt: new Date(), updatedAt: new Date() },
  { id: 'item-042', name: 'Programmer Hoodie', description: 'Warm hoodie with funny code print', price: 49.99, category: 'Clothing', stock: 32, tags: ['hoodie', 'casual', 'programmer'], metadata: { size: 'L', material: 'fleece' }, createdAt: new Date(), updatedAt: new Date() },
  { id: 'item-043', name: 'Developer Cap', description: 'Adjustable cap with developer logo', price: 18.99, category: 'Clothing', stock: 48, tags: ['cap', 'hat', 'accessory'], metadata: { type: 'baseball cap', adjustable: true }, createdAt: new Date(), updatedAt: new Date() },
  { id: 'item-044', name: 'Coding Socks 3-Pack', description: 'Comfortable socks for long coding sessions', price: 19.99, category: 'Clothing', stock: 60, tags: ['socks', 'comfort', 'coding'], metadata: { quantity: 3, material: 'cotton-blend' }, createdAt: new Date(), updatedAt: new Date() },
  { id: 'item-045', name: 'Geek Polo Shirt', description: 'Professional polo shirt with pocket protector', price: 34.99, category: 'Clothing', stock: 28, tags: ['polo', 'shirt', 'professional'], metadata: { size: 'M', material: 'cotton-poly' }, createdAt: new Date(), updatedAt: new Date() },
  { id: 'item-046', name: 'Binary Code T-Shirt', description: 'T-shirt with binary pattern design', price: 22.99, category: 'Clothing', stock: 42, tags: ['tshirt', 'binary', 'geek'], metadata: { size: 'L', print: 'screen-print' }, createdAt: new Date(), updatedAt: new Date() },
  { id: 'item-047', name: 'Tech Conference Backpack', description: 'Laptop backpack with multiple compartments', price: 64.99, category: 'Clothing', stock: 20, tags: ['backpack', 'laptop', 'travel'], metadata: { capacity: '30L', laptop: '15-inch' }, createdAt: new Date(), updatedAt: new Date() },
  { id: 'item-048', name: 'Programmer Sweatpants', description: 'Comfortable sweatpants for home office', price: 39.99, category: 'Clothing', stock: 35, tags: ['sweatpants', 'comfort', 'casual'], metadata: { size: 'M', material: 'cotton-fleece' }, createdAt: new Date(), updatedAt: new Date() },
  { id: 'item-049', name: 'Debugging Crew Socks', description: 'Fun socks with debugging jokes', price: 12.99, category: 'Clothing', stock: 70, tags: ['socks', 'fun', 'debugging'], metadata: { size: 'one-size', material: 'cotton' }, createdAt: new Date(), updatedAt: new Date() },
  { id: 'item-050', name: 'Silicon Valley Jacket', description: 'Lightweight jacket with tech company logo', price: 89.99, category: 'Clothing', stock: 15, tags: ['jacket', 'tech', 'outdoor'], metadata: { size: 'L', waterproof: true }, createdAt: new Date(), updatedAt: new Date() },
  { id: 'item-051', name: 'Coffee Mug T-Shirt', description: 'T-shirt with coffee and code design', price: 21.99, category: 'Clothing', stock: 50, tags: ['tshirt', 'coffee', 'developer'], metadata: { size: 'M', print: 'digital' }, createdAt: new Date(), updatedAt: new Date() },
  { id: 'item-052', name: 'Algorithm Graphic Tee', description: 'Stylish tee with algorithm flowchart', price: 26.99, category: 'Clothing', stock: 38, tags: ['tshirt', 'algorithm', 'graphic'], metadata: { size: 'L', material: 'cotton' }, createdAt: new Date(), updatedAt: new Date() },
  { id: 'item-053', name: 'Ergonomic Wrist Rest', description: 'Wrist rest with gel padding', price: 16.99, category: 'Clothing', stock: 55, tags: ['wrist-rest', 'ergonomic', 'accessory'], metadata: { material: 'gel', color: 'black' }, createdAt: new Date(), updatedAt: new Date() },
  { id: 'item-054', name: 'Laptop Sleeve 13-inch', description: 'Protective neoprene laptop sleeve', price: 24.99, category: 'Clothing', stock: 44, tags: ['sleeve', 'laptop', 'protection'], metadata: { size: '13-inch', material: 'neoprene' }, createdAt: new Date(), updatedAt: new Date() },
  { id: 'item-055', name: 'Compression Gloves', description: 'Fingerless gloves for extended typing', price: 19.99, category: 'Clothing', stock: 30, tags: ['gloves', 'typing', 'ergonomic'], metadata: { size: 'M', material: 'spandex' }, createdAt: new Date(), updatedAt: new Date() },
  { id: 'item-056', name: 'Tech Meetup Badge Holder', description: 'Retractable badge holder with clip', price: 8.99, category: 'Clothing', stock: 80, tags: ['badge', 'holder', 'accessory'], metadata: { length: '36 inches', retractable: true }, createdAt: new Date(), updatedAt: new Date() },
  { id: 'item-057', name: 'Startup Zip-Up Hoodie', description: 'Full-zip hoodie with startup logo', price: 54.99, category: 'Clothing', stock: 25, tags: ['hoodie', 'zip', 'startup'], metadata: { size: 'M', pockets: 2 }, createdAt: new Date(), updatedAt: new Date() },
  { id: 'item-058', name: 'Keyboard Cleaning Kit', description: 'Kit for cleaning keyboards and screens', price: 14.99, category: 'Clothing', stock: 62, tags: ['cleaning', 'keyboard', 'maintenance'], metadata: { items: 'brush, cloth, spray' }, createdAt: new Date(), updatedAt: new Date() },
  { id: 'item-059', name: 'Blue Light Blocking Glasses', description: 'Glasses to reduce eye strain from screens', price: 29.99, category: 'Clothing', stock: 36, tags: ['glasses', 'blue-light', 'health'], metadata: { style: 'round', lensType: 'anti-glare' }, createdAt: new Date(), updatedAt: new Date() },
  { id: 'item-060', name: 'Code Review Lanyard', description: 'Lanyard with code review checklist print', price: 6.99, category: 'Clothing', stock: 95, tags: ['lanyard', 'code-review', 'accessory'], metadata: { length: '18 inches', material: 'nylon' }, createdAt: new Date(), updatedAt: new Date() },

  // Home (20 items)
  { id: 'item-061', name: 'Desk Organizer Bamboo', description: 'Eco-friendly bamboo desk organizer', price: 34.99, category: 'Home', stock: 28, tags: ['organizer', 'bamboo', 'desk'], metadata: { material: 'bamboo', compartments: 5 }, createdAt: new Date(), updatedAt: new Date() },
  { id: 'item-062', name: 'Wireless Phone Charger', description: 'Fast wireless charging pad for smartphones', price: 22.99, category: 'Home', stock: 45, tags: ['charger', 'wireless', 'phone'], metadata: { brand: 'ChargeFast', wattage: '15W' }, createdAt: new Date(), updatedAt: new Date() },
  { id: 'item-063', name: 'Noise Cancelling Earplugs', description: 'Comfortable earplugs for focus and sleep', price: 15.99, category: 'Home', stock: 58, tags: ['earplugs', 'noise-cancel', 'focus'], metadata: { quantity: 2, material: 'silicone' }, createdAt: new Date(), updatedAt: new Date() },
  { id: 'item-064', name: 'Standing Desk Converter', description: 'Convert any desk to a standing desk', price: 149.99, category: 'Home', stock: 10, tags: ['standing-desk', 'converter', 'ergonomic'], metadata: { height: 'adjustable', capacity: '35 lbs' }, createdAt: new Date(), updatedAt: new Date() },
  { id: 'item-065', name: 'Monitor Riser Shelf', description: 'Wooden monitor riser with storage', price: 28.99, category: 'Home', stock: 36, tags: ['monitor', 'riser', 'storage'], metadata: { material: 'wood', height: '4 inches' }, createdAt: new Date(), updatedAt: new Date() },
  { id: 'item-066', name: 'Cable Management Box', description: 'Hide and organize power cables', price: 19.99, category: 'Home', stock: 42, tags: ['cable', 'organizer', 'box'], metadata: { size: 'large', material: 'ABS plastic' }, createdAt: new Date(), updatedAt: new Date() },
  { id: 'item-067', name: 'Whiteboard Desktop', description: 'Small whiteboard for desktop notes', price: 18.99, category: 'Home', stock: 50, tags: ['whiteboard', 'desktop', 'notes'], metadata: { size: '12x8 inches', includes: 'markers' }, createdAt: new Date(), updatedAt: new Date() },
  { id: 'item-068', name: 'Desk Drawer Organizer', description: 'Expandable drawer organizer set', price: 16.99, category: 'Home', stock: 48, tags: ['organizer', 'drawer', 'expandable'], metadata: { pieces: 6, adjustable: true }, createdAt: new Date(), updatedAt: new Date() },
  { id: 'item-069', name: 'Ergonomic Footrest', description: 'Adjustable footrest for better posture', price: 32.99, category: 'Home', stock: 26, tags: ['footrest', 'ergonomic', 'posture'], metadata: { height: 'adjustable', angle: 'adjustable' }, createdAt: new Date(), updatedAt: new Date() },
  { id: 'item-070', name: 'Plant Pot Set Office', description: 'Set of 3 small planters for desk plants', price: 24.99, category: 'Home', stock: 40, tags: ['plant', 'pot', 'desk'], metadata: { quantity: 3, material: 'ceramic' }, createdAt: new Date(), updatedAt: new Date() },
  { id: 'item-071', name: 'Air Purifier Desktop', description: 'Compact air purifier for personal space', price: 54.99, category: 'Home', stock: 18, tags: ['air-purifier', 'desktop', 'health'], metadata: { coverage: '100 sq ft', filter: 'HEPA' }, createdAt: new Date(), updatedAt: new Date() },
  { id: 'item-072', name: 'Mini Fridge for Desk', description: 'Portable mini fridge holds 6 cans', price: 49.99, category: 'Home', stock: 14, tags: ['fridge', 'mini', 'portable'], metadata: { capacity: '4L', powered: 'USB or AC' }, createdAt: new Date(), updatedAt: new Date() },
  { id: 'item-073', name: 'Desk Fan USB', description: 'Quiet USB-powered desk fan', price: 19.99, category: 'Home', stock: 52, tags: ['fan', 'desk', 'usb'], metadata: { noise: '30dB', speeds: 3 }, createdAt: new Date(), updatedAt: new Date() },
  { id: 'item-074', name: 'Sticky Note Set', description: 'Colorful sticky notes assorted sizes', price: 12.99, category: 'Home', stock: 75, tags: ['sticky-notes', 'office', 'stationery'], metadata: { colors: 6, sheets: 600 }, createdAt: new Date(), updatedAt: new Date() },
  { id: 'item-075', name: 'Pen Holder Marble', description: 'Stylish marble pattern pen holder', price: 14.99, category: 'Home', stock: 56, tags: ['pen-holder', 'marble', 'desk'], metadata: { material: 'ceramic', compartments: 3 }, createdAt: new Date(), updatedAt: new Date() },
  { id: 'item-076', name: 'Notebook Set Professional', description: 'Set of 3 hardcover notebooks', price: 21.99, category: 'Home', stock: 38, tags: ['notebook', 'journal', 'stationery'], metadata: { quantity: 3, pages: 192 }, createdAt: new Date(), updatedAt: new Date() },
  { id: 'item-077', name: 'Bookend Set Metal', description: 'Heavy-duty metal bookends', price: 24.99, category: 'Home', stock: 32, tags: ['bookend', 'metal', 'desk'], metadata: { quantity: 2, material: 'steel' }, createdAt: new Date(), updatedAt: new Date() },
  { id: 'item-078', name: 'Trash Can Desktop', description: 'Small mesh trash can for desk', price: 11.99, category: 'Home', stock: 64, tags: ['trash-can', 'desk', 'mesh'], metadata: { capacity: '1.3 gallons', material: 'metal mesh' }, createdAt: new Date(), updatedAt: new Date() },
  { id: 'item-079', name: 'Desk Mat Large', description: 'Large desk mat mousepad combo', price: 29.99, category: 'Home', stock: 34, tags: ['desk-mat', 'mousepad', 'large'], metadata: { size: '31x15 inches', material: 'microfiber' }, createdAt: new Date(), updatedAt: new Date() },
  { id: 'item-080', name: 'Clock Digital LED', description: 'LED alarm clock with temperature display', price: 18.99, category: 'Home', stock: 46, tags: ['clock', 'led', 'alarm'], metadata: { display: 'LED', features: 'temp, date, alarm' }, createdAt: new Date(), updatedAt: new Date() },

  // Sports (20 items)
  { id: 'item-081', name: 'Fitness Tracker Band', description: 'Activity tracker with heart rate monitor', price: 39.99, category: 'Sports', stock: 30, tags: ['fitness', 'tracker', 'health'], metadata: { features: 'steps, heart-rate, sleep', battery: '7 days' }, createdAt: new Date(), updatedAt: new Date() },
  { id: 'item-082', name: 'Exercise Ball 65cm', description: 'Anti-burst exercise ball for core workouts', price: 24.99, category: 'Sports', stock: 22, tags: ['exercise', 'ball', 'fitness'], metadata: { size: '65cm', capacity: '2000 lbs' }, createdAt: new Date(), updatedAt: new Date() },
  { id: 'item-083', name: 'Foam Yoga Block', description: 'High-density foam block for yoga practice', price: 9.99, category: 'Sports', stock: 58, tags: ['yoga', 'block', 'foam'], metadata: { size: '9x6x4 inches', material: 'EVA foam' }, createdAt: new Date(), updatedAt: new Date() },
  { id: 'item-084', name: 'Water Bottle 32oz', description: 'Stainless steel insulated water bottle', price: 27.99, category: 'Sports', stock: 44, tags: ['water-bottle', 'insulated', 'hydration'], metadata: { capacity: '32oz', keeps-cold: '24 hours' }, createdAt: new Date(), updatedAt: new Date() },
  { id: 'item-085', name: 'Resistance Band Set', description: 'Set of 5 resistance bands with handles', price: 22.99, category: 'Sports', stock: 36, tags: ['resistance', 'bands', 'workout'], metadata: { quantity: 5, levels: 'light to heavy' }, createdAt: new Date(), updatedAt: new Date() },
  { id: 'item-086', name: 'Jump Rope Weighted', description: 'Weighted jump rope for cardio training', price: 16.99, category: 'Sports', stock: 50, tags: ['jump-rope', 'cardio', 'training'], metadata: { length: 'adjustable', weight: '0.5 lb' }, createdAt: new Date(), updatedAt: new Date() },
  { id: 'item-087', name: 'Yoga Mat Premium', description: 'Extra thick non-slip yoga mat', price: 34.99, category: 'Sports', stock: 28, tags: ['yoga', 'mat', 'exercise'], metadata: { thickness: '6mm', material: 'TPE' }, createdAt: new Date(), updatedAt: new Date() },
  { id: 'item-088', name: 'Ankle Weights Pair', description: 'Adjustable ankle weights for training', price: 19.99, category: 'Sports', stock: 32, tags: ['weights', 'ankle', 'training'], metadata: { weight: '5 lbs each', adjustable: true }, createdAt: new Date(), updatedAt: new Date() },
  { id: 'item-089', name: 'Kettlebell 15lb', description: 'Cast iron kettlebell with grip handle', price: 29.99, category: 'Sports', stock: 24, tags: ['kettlebell', 'weight', 'strength'], metadata: { weight: '15 lbs', material: 'cast iron' }, createdAt: new Date(), updatedAt: new Date() },
  { id: 'item-090', name: 'Ab Roller Wheel', description: 'Core exercise ab roller with knee pad', price: 14.99, category: 'Sports', stock: 42, tags: ['ab-roller', 'core', 'exercise'], metadata: { wheels: 2, includes: 'knee pad' }, createdAt: new Date(), updatedAt: new Date() },
  { id: 'item-091', name: 'Massage Roller Foam', description: 'Textured foam roller for muscle recovery', price: 21.99, category: 'Sports', stock: 38, tags: ['foam-roller', 'massage', 'recovery'], metadata: { size: '18 inches', density: 'medium' }, createdAt: new Date(), updatedAt: new Date() },
  { id: 'item-092', name: 'Push-Up Bars', description: 'Ergonomic push-up bars with rubber grips', price: 18.99, category: 'Sports', stock: 46, tags: ['push-up', 'bars', 'strength'], metadata: { material: 'steel', grips: 'foam' }, createdAt: new Date(), updatedAt: new Date() },
  { id: 'item-093', name: 'Gym Towel Microfiber', description: 'Quick-dry microfiber gym towel', price: 12.99, category: 'Sports', stock: 60, tags: ['towel', 'gym', 'microfiber'], metadata: { size: '30x60 inches', material: 'microfiber' }, createdAt: new Date(), updatedAt: new Date() },
  { id: 'item-094', name: 'Exercise Bike Pedals', description: 'Portable desk bike pedal exerciser', price: 44.99, category: 'Sports', stock: 16, tags: ['bike', 'pedals', 'desk-exercise'], metadata: { resistance: 'adjustable', display: 'LCD' }, createdAt: new Date(), updatedAt: new Date() },
  { id: 'item-095', name: 'Protein Shaker Bottle', description: 'BPA-free shaker bottle with mixer ball', price: 9.99, category: 'Sports', stock: 70, tags: ['shaker', 'bottle', 'protein'], metadata: { capacity: '28oz', includes: 'mixer ball' }, createdAt: new Date(), updatedAt: new Date() },
  { id: 'item-096', name: 'Gym Bag Duffel', description: 'Large duffel bag with shoe compartment', price: 39.99, category: 'Sports', stock: 26, tags: ['gym-bag', 'duffel', 'sports'], metadata: { capacity: '45L', compartments: 'multiple' }, createdAt: new Date(), updatedAt: new Date() },
  { id: 'item-097', name: 'Cooling Towel', description: 'Instant cooling towel for workouts', price: 11.99, category: 'Sports', stock: 54, tags: ['cooling', 'towel', 'workout'], metadata: { size: '12x40 inches', activation: 'water' }, createdAt: new Date(), updatedAt: new Date() },
  { id: 'item-098', name: 'Balance Board', description: 'Wooden balance board for core training', price: 34.99, category: 'Sports', stock: 20, tags: ['balance', 'board', 'core'], metadata: { diameter: '15 inches', material: 'wood' }, createdAt: new Date(), updatedAt: new Date() },
  { id: 'item-099', name: 'Sweat Headband 3-Pack', description: 'Moisture-wicking headbands for sports', price: 8.99, category: 'Sports', stock: 68, tags: ['headband', 'sweat', 'sports'], metadata: { quantity: 3, material: 'polyester' }, createdAt: new Date(), updatedAt: new Date() },
  { id: 'item-100', name: 'Agility Ladder', description: '12-rung speed agility ladder for training', price: 16.99, category: 'Sports', stock: 34, tags: ['agility', 'ladder', 'training'], metadata: { rungs: 12, length: '20 feet' }, createdAt: new Date(), updatedAt: new Date() }
];

// Insert all items
db.items.insertMany(items);

// Print summary
const itemCount = db.items.countDocuments();
const electronicCount = db.items.countDocuments({ category: 'Electronics' });
const booksCount = db.items.countDocuments({ category: 'Books' });
const clothingCount = db.items.countDocuments({ category: 'Clothing' });
const homeCount = db.items.countDocuments({ category: 'Home' });
const sportsCount = db.items.countDocuments({ category: 'Sports' });

print('===========================================');
print('MongoDB initialization completed!');
print('Total items inserted: ' + itemCount);
print('Electronics: ' + electronicCount);
print('Books: ' + booksCount);
print('Clothing: ' + clothingCount);
print('Home: ' + homeCount);
print('Sports: ' + sportsCount);
print('===========================================');
print('Collection: items');
print('Database: cruddb');
print('Indexes: id (unique), category, price, text search');
print('===========================================');
