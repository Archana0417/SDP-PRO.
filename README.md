# ShopLytix – Retail, Made Intelligent

**ShopLytix** is a modern, enterprise-grade AI-powered Retail Intelligence Web Application designed for **Supermarkets, Shopping Malls, Fashion Stores, Electronics Stores, Department Stores, Jewellery Stores, Lifestyle Stores, and Multi-branch Retail Chains**.

The platform unifies footfall tracking, computer vision telemetry, shopper behavior heatmaps, checkout queue management, inventory velocity, and multi-branch chain benchmarking into a cohesive web experience.

---

## 🎨 Global Design System

The application strictly implements the **White + Mint Green + Forest Green** enterprise SaaS design system:

| Token | Hex Value | Role / Usage |
| :--- | :--- | :--- |
| **Primary Background** | `#FFFFFF` | Main card surfaces, form containers, modal panels |
| **Secondary Background** | `#F5FAF7` | Workspace canvases, subtle background strips, tables |
| **Card Background** | `#EAF7F0` | Highlighted metric cards, badges, active states |
| **Mint Accent** | `#62B895` | Interactive accents, chart series, progress indicators |
| **Forest Green** | `#174C3C` | Primary buttons, headers, prominent typography, branding |
| **Secondary Text** | `#638477` | Descriptive captions, subtle labels, timestamps |
| **Border Color** | `#DCECE3` | Card borders, table dividers, input field outlines |

---

## 🔐 Demo Account & Original Business Account Management

ShopLytix provides full separation between **Demo Sandbox Accounts** and **Original Registered Business Accounts**:

### 1. Demo Account
- **Credentials:**
  - `director@shoplytix.com` / `ShopLytix2026!` (Supermarket Director)
  - `fashion.lead@shoplytix.com` / `ShopLytix2026!` (Fashion Manager)
  - `analyst@shoplytix.com` / `ShopLytix2026!` (Tech Store Analyst)
- **Visual Identification:**
  - Distinct `DEMO ACCOUNT (SANDBOX)` badge in header.
  - Notice alert banner at the top of Store Overview indicating simulated data.
  - User profile labeled with `(Demo)` suffix.
- **Sample Store & Analytics:** Pre-loaded multi-branch fleet, LiDAR telemetry, and 6 active checkout counters.

### 2. Original Business Account
- **Registration Flow:**
  - Created via "Register your business" on Page 2.
  - Collects Organization Name, Owner Name, Business Email, Password (8+ character validation), Contact Number, Business Type, and Fleet Size.
  - **Duplicate Prevention:** Rejects duplicate registrations if the email is already registered or matches an active demo email.
  - **Account Isolation:** Persisted separately in `localStorage` under `shoplytix_registered_accounts`.
- **Dedicated Store Calibration:**
  - Immediately directs to Store Setup (Page 3) to configure store name, location, and upload custom store photography.
  - Launches into Store Overview tagged with `ORIGINAL BUSINESS ACCOUNT`, showing their actual company branding and custom uploaded photograph.

### 3. Account Lifecycle & Demo Deletion
- **Strict Separation:** Original business accounts are never overwritten by demo data or demo resets.
- **Delete Demo Account:**
  - Available via the Store Overview demo banner and Settings (`#subview-settings`) under "Account & License Management".
  - Opens a confirmation dialog: `Delete Demo Account?`.
  - When confirmed, deactivates demo credentials and signs out of demo mode.
  - **Original registered business accounts are completely untouched and safe.**
- **Restore Demo Sandbox:** If users or testers wish to explore sample data again later, a "Restore Demo Account" action is available without impacting existing original accounts.

---

## 📱 Page & Feature Architecture

### 1. Page 1 – Enterprise Login Page (`#page-login`)
* **Split-Screen Ratio:** 58% Left Showcase / 42% Right Login Panel.
* **Left Showcase (58%):**
  * High-resolution retail interior photography featuring modern architectural shelving, glass, warm ambient lighting, and indoor plants (**zero humans, customers, cashiers, or silhouettes**).
  * **Realistic Laptop Mockup:** Displays the live ShopLytix performance dashboard, window controls, total sales ($148,920), shopper traffic (14,820), conversion rate (24.8%), inventory health (94.2%), and hourly footfall curve.
  * **Realistic Smartphone Mockup:** High-fidelity iPhone frame with dynamic island, mobile store overview, sales summary ($38,420), dwell time (24.6 min), and inventory status.
  * **Floating Badges:** Live LiDAR sensor grid status and `+18.4% Conversion Lift` badge.
* **Right Panel (42%):**
  * ShopLytix emblem, **ENTERPRISE RETAIL INTELLIGENCE** pill badge, and "Welcome Back" greeting.
  * Business Email and Password inputs with an interactive show/hide password toggle.
  * "Remember Me" checkbox and "Forgot Password?" interactive alert.
  * 1-Click Demo Logins for **Supermarket Director**, **Fashion Store Manager**, and **Tech Store Analyst**.
  * **5 Sector Icons:** Supermarket (`shopping-cart`), Fashion (`shirt`), Electronics (`smartphone`), Jewellery (`gem`), and Lifestyle (`sparkles`).
  * Seamless link to Business Registration.

### 2. Page 2 – Business Registration (`#page-register`)
* **Form Fields:** Organization Name, Owner Name, Business Email, Password, Contact Number, Business Type, and Active Fleet Size.
* **Supported Business Types:** Supermarket, Shopping Mall, Fashion Store, Electronics Store, Department Store, Jewellery Store, Lifestyle Store, Other Retail Business.
* **Validation & Flow:** Enterprise email format verification, 8+ character password strength check, inline alerts, and direct transition into Store Setup.

### 3. Page 3 – Store Setup & Calibration (`#page-setup`)
* **Store Parameters:** Store Name, Organization Name, Store Type, Branch Identifier, Physical Location, and Number of Active Branches.
* **Image Upload & Presets:**
  * Curated gallery of 6 commercial presets without human silhouettes (Supermarket Aisle, Fashion Boutique, Electronics Showroom, Jewellery Salon, Lifestyle Studio, Mall Concourse).
  * Custom photo drag-and-drop / file selector with instant base64 preview and removal.
* **State Persistence:** The chosen store image is saved into active application state and `localStorage`, and **reused directly in the Store Overview header**.

### 4. Page 4+ – Retail Intelligence Command Center (`#page-dashboard`)
* **Top Header:** Store switcher dropdown, live sensor grid status (28/28 active), interactive date range selector, notification drawer, and user profile pill.
* **Store Overview Subview:**
  * **Hero Banner:** Proudly displays the configured/uploaded store photograph with dark-forest glassmorphism overlay, active status, and store location.
  * **6 Interactive KPI Cards with Store Camera View:**
    * All 6 cards feature subtle hover transitions and a distinct `"Cam View"` indicator.
    * Clicking any KPI card opens a dedicated **Large CCTV Analytics Modal (`#modal-kpi-detail`)**:
      * **Top Bar:** Metric Title, Metric Value, Trend Indicator, Selected Branch Badge, and Close Button.
      * **Live Store Camera Surveillance View:** Realistic store interior CCTV camera perspective (**zero faces/identifiable people**), Camera Name, Camera ID, Store Branch, Zone Location, Live Status indicator, and live HUD timestamp clock.
      * **Interactive Lens Angle Switcher:** 1-click button to toggle between Primary and Alternate Camera Angles (e.g., Entrance Atrium to Central Shopping Aisle; Checkout Counter to Multi-Lane Overhead Grid).
      * **Privacy Masking Guarantee:** Active compliance banner guaranteeing zero biometric or facial retention.
      * **KPI-Specific Camera Views & Telemetry:**
        1. **Today's Sales:** Checkout counter camera view, billing & transaction activity stream, sales by hour Chart.js curve, settled transactions count, avg ticket value, best-performing product categories table with share & DoD lift.
        2. **Shopper Footfall:** Store entrance camera view, shopping aisle camera view, shopper traffic activity, in-store LiDAR shopper occupancy, total visitors, hourly footfall chart, peak shopping time, and zone-wise visitor distribution table.
        3. **Average Dwell Time:** Store aisle & product display camera view, duration histogram chart, average time spent in each zone, most visited sections ranking, and optical gaze engagement tracking.
        4. **Conversion Rate:** Checkout & store exit camera view, visitor-to-purchase conversion rate, total visitors vs settled transactions, conversion trend chart by hour, complete 4-tier retail conversion funnel, and time-of-day conversion breakdown.
        5. **Average Checkout Wait:** Checkout counter & multi-lane camera view, active counters (6/6), average wait time, lane-wise queue comparison chart, cashier performance table, and active bottleneck surge alert with 1-click roaming assistance dispatch.
        6. **Inventory Health:** Product shelf camera view & grocery display view, shelf availability score (96.4%), empty shelf gap detection (0 gaps), category-wise planogram progress bars, and low-stock product alerts table with interactive "Generate Instant PO" action.
  * **Charts:** Hourly footfall timeline with 7-day average baseline, and Department revenue share donut chart (with SVG fallbacks).
  * **Live Activity Feed:** Auto-refreshing event ticker for queue alerts, ingress surges, and stock warnings.
* **Shopper Behaviour Subview:**
  * **2D Interactive Heatmap:** 8 architectural floorplan zones (Entrance, Seasonal Promos, Showcase, Aisles A & B, Consultation Hub, Checkout, Exit).
  * **Overlay Modes:** Toggle between Traffic Density, Dwell Hotspots, and Basket Conversion.
  * **Zone Telemetry Modal:** Deep dive on dwell times, footfall counts, and optical observations.
  * **Customer Funnel & Demographics:** Passersby-to-purchase funnel, Group vs. Solo split (64% solo), and repeat loyalty ratios.
* **Queue & Checkout Subview:**
  * **Live Counters 01 to 06:** Real-time lane status, cashier profiles, scan throughput (items/min), and animated customer waiting dots.
  * **AI Bottleneck Prediction:** Live alert warning of upcoming evening surges with 1-click counter dispatch.
  * **Queue Trend Chart:** Hourly wait times tracked against a strict 3.0-minute target SLA.
* **Inventory Velocity Subview:**
  * Categorized stock health (Critical Alert, Restock Warning, Optimal, Overstock Risk).
  * Real-time search filter by SKU, item name, and category.
  * One-click CSV manifest download (`ShopLytix_Intelligence_Export.csv`).
* **Multi-Branch Chains Subview:**
  * Fleet comparison chart across 5 primary branches (Downtown Flagship, Metro Galleria, North Point Tech, Grand Horizon Luxury, Waterfront Nordic).
  * Branch leaderboards ranked by YoY revenue lift and operational efficiency.
* **AI Copilot & Prescriptive Insights:**
  * High-impact prescriptive cards with projected dollar lifts and executable strategies.
  * **Natural Language Query Interface:** Ask questions regarding footfall, queues, stock, or revenue and receive instant camera/sensor answers.
* **Executive Reports & Store Configuration:**
  * Print-ready daily flash performance digest.
  * Hardware sensor calibration diagnostics (LiDAR, optical cameras, POS registers).

---

## 🚀 How to Run the Application

The web application is built with zero compile or build dependencies.

1. Navigate to the project directory:
   ```powershell
   c:\Users\archa\OneDrive\Desktop\SDP PRO
   ```
2. Double-click or open `index.html` in any web browser:
   ```powershell
   Start-Process "c:\Users\archa\OneDrive\Desktop\SDP PRO\index.html"
   ```
3. Use the demo account buttons on the login screen or register a new business to test the complete onboarding and intelligence workflow.
