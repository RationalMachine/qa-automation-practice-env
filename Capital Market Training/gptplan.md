1️⃣ Key Topics (Foundational Pillars)

These are the non-negotiable conceptual pillars a Functional / Manual QA must understand to survive a Capital Markets interview and role.

#	Key Topic	Why This Is Core
1	Capital Markets Trade Lifecycle	Almost every question assumes lifecycle literacy
2	Asset Classes & Product Types	Scenarios span equities, bonds, derivatives, FX, SBL
3	Order Management & Execution Flow	OMS / EMS / routing logic is foundational
4	Market Data & Pricing	Stale data, latency, pricing accuracy recur constantly
5	Risk Management Concepts	Pre-trade, post-trade, limits, VaR, margin
6	Settlement & Post-Trade Processing	Breaks, fails, reconciliation, cash/securities movement
7	Regulatory Reporting & Compliance	SFTR, MiFID II, TRACE, audit trails
8	Integration & Messaging (FIX)	Deeply embedded across difficulty levels
9	Reconciliation & Data Integrity	Daily operational reality in banks
10	Batch Processing & EOD Controls	End-of-day reliability is heavily tested
11	Securities Lending & Repo Domain	Large dedicated section → must-know
12	QA Testing Mindset in Capital Markets	How QA thinks, not just what systems do


⸻

2️⃣ Key Sub-Topics (What the Candidate Must Actually Learn)

This is where interview success is won or lost.

🔹 1. Capital Markets Trade Lifecycle
	•	Order creation vs execution vs settlement
	•	Trade states and transitions
	•	Amendments, cancellations, partial fills
	•	Trade date vs settlement date
	•	Lifecycle events vs reporting events

⸻

🔹 2. Asset Classes & Product Types
	•	Equities (cash market)
	•	Bonds / Credit instruments
	•	FX Spot vs FX Options
	•	Futures vs Options (basic differentiation)
	•	Securities Lending (SBL)
	•	Repo & Buy-Sell Back
	•	Multi-asset portfolios

⸻

🔹 3. Order Management & Execution Flow
	•	OMS vs EMS roles
	•	High-touch vs low-touch orders
	•	Smart Order Routing (SOR)
	•	Multi-venue execution
	•	Execution confirmations & rejections
	•	Self-trade prevention & cross prohibition

⸻

🔹 4. Market Data & Pricing
	•	Real-time vs delayed feeds
	•	Last Known Price logic
	•	Stale price detection
	•	Price precision & rounding
	•	Corporate actions impact on pricing
	•	Pricing service dependencies

⸻

🔹 5. Risk Management Concepts
	•	Pre-trade risk checks
	•	Credit limits & capital checks
	•	Position limits
	•	Margin & haircut concepts
	•	VaR basics (conceptual, not math-heavy)
	•	Intraday vs EOD risk

⸻

🔹 6. Settlement & Post-Trade Processing
	•	Cash vs securities settlement
	•	Dual-leg transactions (repo, buy-sell back)
	•	Settlement failures & retries
	•	Instruction validation (accounts, dates)
	•	Corporate actions during settlement
	•	OSP vs SDI concepts (Murex-style systems)

⸻

🔹 7. Regulatory Reporting & Compliance
	•	Why regulators require reporting
	•	Trade vs lifecycle vs collateral reports
	•	Mandatory vs optional fields
	•	Reporting timelines (T, T+1)
	•	Audit trails & reconstruction
	•	Breach detection & escalation

⸻

🔹 8. Integration & Messaging (FIX)
	•	What FIX is and why it exists
	•	Order, execution, cancel flows
	•	Message sequencing
	•	Mandatory vs optional tags
	•	Handling malformed messages
	•	Recovery after disconnects

⸻

🔹 9. Reconciliation & Data Integrity
	•	Internal vs external reconciliation
	•	Trade count mismatches
	•	Field-level mismatches
	•	Source-of-truth reasoning
	•	Break investigation approach
	•	Matching vs unmatched logic

⸻

🔹 10. Batch Processing & EOD Controls
	•	Purpose of EOD batches
	•	Cut-off times
	•	Batch dependency chains
	•	Restart & recovery logic
	•	Data completeness checks
	•	SLA validation

⸻

🔹 11. Securities Lending & Repo Domain
	•	Lending lifecycle
	•	Collateral management
	•	Margin calls
	•	Recalls & substitutions
	•	SFTR reporting action types
	•	Trade repository interactions

⸻

🔹 12. QA Testing Mindset in Capital Markets
	•	Thinking in flows, not screens
	•	Identifying failure points
	•	Boundary & negative testing
	•	Multi-system validation thinking
	•	Root-cause driven debugging
	•	Regulatory impact awareness

⸻

3️⃣ Challenging Topics (Where Most Candidates Fail)

These are not “advanced” academically, but operationally hard for newcomers.

Area	Why It’s Challenging
FIX Protocol Testing	Abstract, non-visual, log-driven
Risk Engines & VaR	Conceptual opacity + real-time behavior
Securities Lending + SFTR	Dense lifecycle + regulatory coupling
Multi-System Debugging	OMS → Risk → Reporting → UI
Reconciliation Break Analysis	Requires detective mindset
Failover & Resilience Scenarios	Rare but heavily tested
Regulatory Audit Trails	Time-based reconstruction logic
Cross-Asset Aggregation	Different rules, same dashboard