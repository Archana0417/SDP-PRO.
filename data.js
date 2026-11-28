/**
 * ShopLytix - Retail, Made Intelligent
 * Mock Datasets, Store Profiles, Live Sensors, and Vertical Intelligence
 */

window.SHOPLYTIX_DATA = {
  // Sector definitions with icons and descriptions
  sectors: [
    {
      id: 'supermarket',
      name: 'Supermarkets',
      icon: 'shopping-cart',
      description: 'High-frequency grocery aisles, deli zones, checkout throughput, and perishable inventory tracking.',
      tag: 'Fast Grocery',
      avgDwell: '22 mins',
      avgBasket: '$48.50',
      peakHours: '17:00 - 20:00'
    },
    {
      id: 'mall',
      name: 'Shopping Malls',
      icon: 'building-2',
      description: 'Atrium footfall density, multi-level traffic circulation, anchor store spillover, and entrance analytics.',
      tag: 'Multi-Level Complex',
      avgDwell: '85 mins',
      avgBasket: '$142.00',
      peakHours: '14:00 - 19:30'
    },
    {
      id: 'fashion',
      name: 'Fashion Stores',
      icon: 'shirt',
      description: 'Fitting room conversion rates, seasonal rack dwell time, window display attraction, and size variant velocity.',
      tag: 'Apparel & Trends',
      avgDwell: '34 mins',
      avgBasket: '$118.20',
      peakHours: '15:00 - 20:30'
    },
    {
      id: 'electronics',
      name: 'Electronics Stores',
      icon: 'smartphone',
      description: 'Interactive demo table engagement, gadget comparison dwell, staff consultation ratio, and high-ticket accessory cross-sell.',
      tag: 'Tech & Audio',
      avgDwell: '38 mins',
      avgBasket: '$320.00',
      peakHours: '16:00 - 20:00'
    },
    {
      id: 'department',
      name: 'Department Stores',
      icon: 'layers',
      description: 'Multi-category department cross-shopping, beauty counter conversions, escalator transit heatmaps, and seasonal promotions.',
      tag: 'Omni-Department',
      avgDwell: '52 mins',
      avgBasket: '$165.40',
      peakHours: '13:00 - 18:30'
    },
    {
      id: 'jewellery',
      name: 'Jewellery Stores',
      icon: 'gem',
      description: 'VIP consultation desk security, showcase gaze tracking, high-value conversion security, and appointment pacing.',
      tag: 'Luxury & Gold',
      avgDwell: '46 mins',
      avgBasket: '$890.00',
      peakHours: '16:00 - 19:00'
    },
    {
      id: 'lifestyle',
      name: 'Lifestyle Stores',
      icon: 'sparkles',
      description: 'Home décor staging engagement, sensory product sampling, gift seasonal velocity, and experiential dwell.',
      tag: 'Living & Decor',
      avgDwell: '29 mins',
      avgBasket: '$72.80',
      peakHours: '14:30 - 19:00'
    },
    {
      id: 'chain',
      name: 'Multi-branch Chains',
      icon: 'network',
      description: 'Enterprise fleet benchmarking, regional performance parity, inventory rebalancing, and standardized checkout SLA.',
      tag: 'Enterprise Chain',
      avgDwell: '31 mins',
      avgBasket: '$84.10',
      peakHours: '16:30 - 20:30'
    }
  ],

  // Curated preset photography for stores (STRICTLY NO HUMANS, MODELS OR SILHOUETTES)
  storePresets: [
    {
      id: 'supermarket-modern',
      title: 'Gourmet Supermarket & Deli',
      type: 'Supermarket',
      image: 'assets/img/store-supermarket.jpg',
      description: 'Minimalist wooden produce racks, warm directional LED lighting, and polished polished stone flooring.'
    },
    {
      id: 'fashion-boutique',
      title: 'Minimalist Fashion Pavilion',
      type: 'Fashion Store',
      image: 'assets/img/store-fashion.jpg',
      description: 'Matte black architectural rails, terrazzo displays, acoustic wood slats, and lush indoor monstera plants.'
    },
    {
      id: 'electronics-hub',
      title: 'Future Tech & Concept Store',
      type: 'Electronics Store',
      image: 'assets/img/store-electronics.jpg',
      description: 'Sleek white glass cantilever tables, diffused ceiling light panels, and minimalist perimeter shelving.'
    },
    {
      id: 'jewellery-salon',
      title: 'Prestige Jewellery & Horology Salon',
      type: 'Jewellery Store',
      image: 'assets/img/store-jewellery.jpg',
      description: 'Tempered glass showcases, velvet consultation pods, bronze metal trim, and precision museum lighting.'
    },
    {
      id: 'lifestyle-living',
      title: 'Nordic Lifestyle & Homeware Studio',
      type: 'Lifestyle Store',
      image: 'assets/img/store-lifestyle.jpg',
      description: 'Warm oak timber displays, ceramic staging pedestals, linen partitions, and soft atmospheric downlights.'
    },
    {
      id: 'mall-grand',
      title: 'Grand Galleria Shopping Mall',
      type: 'Shopping Mall',
      image: 'assets/img/store-mall.jpg',
      description: 'Multi-tiered curved glass balconies, skylight daylighting, marble concourse, and modern retail facade.'
    }
  ],

  // Default active stores for multi-branch switching & benchmarking
  branches: [
    {
      id: 'branch-1',
      name: 'ShopLytix Flagship Downtown',
      orgName: 'ShopLytix Retail Group',
      type: 'Supermarket',
      location: 'Central Plaza, Floor 1-2, Metropolis',
      branchesCount: '12 Active Branches',
      image: 'assets/img/store-supermarket.jpg',
      metrics: {
        todaySales: '$38,420',
        salesLift: '+14.8%',
        footfall: '3,840',
        footfallLift: '+9.2%',
        avgDwell: '24.6 min',
        dwellLift: '+3.4%',
        conversion: '28.4%',
        conversionLift: '+2.1%',
        queueAvg: '1.9 min',
        inventoryHealth: '96.4%',
        activeStaff: 18,
        sensorsOnline: '28 / 28'
      }
    },
    {
      id: 'branch-2',
      name: 'Metro Galleria Concept Store',
      orgName: 'ShopLytix Retail Group',
      type: 'Fashion Store',
      location: 'Galleria West Wing, Suite 104',
      branchesCount: '12 Active Branches',
      image: 'assets/img/store-fashion.jpg',
      metrics: {
        todaySales: '$29,150',
        salesLift: '+18.2%',
        footfall: '2,140',
        footfallLift: '+12.5%',
        avgDwell: '36.2 min',
        dwellLift: '+5.1%',
        conversion: '23.8%',
        conversionLift: '+3.5%',
        queueAvg: '2.4 min',
        inventoryHealth: '94.8%',
        activeStaff: 14,
        sensorsOnline: '22 / 22'
      }
    },
    {
      id: 'branch-3',
      name: 'North Point Tech Pavilion',
      orgName: 'ShopLytix Retail Group',
      type: 'Electronics Store',
      location: 'Innovation Arcade, Level 3',
      branchesCount: '12 Active Branches',
      image: 'assets/img/store-electronics.jpg',
      metrics: {
        todaySales: '$52,900',
        salesLift: '+22.4%',
        footfall: '1,890',
        footfallLift: '+7.6%',
        avgDwell: '39.8 min',
        dwellLift: '+4.0%',
        conversion: '19.4%',
        conversionLift: '+1.8%',
        queueAvg: '1.5 min',
        inventoryHealth: '98.1%',
        activeStaff: 16,
        sensorsOnline: '32 / 32'
      }
    },
    {
      id: 'branch-4',
      name: 'Grand Horizon Luxury Salon',
      orgName: 'ShopLytix Retail Group',
      type: 'Jewellery Store',
      location: 'Heritage Arcade, Private Suite 7',
      branchesCount: '12 Active Branches',
      image: 'assets/img/store-jewellery.jpg',
      metrics: {
        todaySales: '$74,200',
        salesLift: '+8.9%',
        footfall: '480',
        footfallLift: '+4.2%',
        avgDwell: '48.5 min',
        dwellLift: '+6.2%',
        conversion: '34.2%',
        conversionLift: '+4.1%',
        queueAvg: '0.8 min',
        inventoryHealth: '99.5%',
        activeStaff: 10,
        sensorsOnline: '18 / 18'
      }
    },
    {
      id: 'branch-5',
      name: 'Waterfront Nordic Living',
      orgName: 'ShopLytix Retail Group',
      type: 'Lifestyle Store',
      location: 'Harbor Promenade, Unit 12B',
      branchesCount: '12 Active Branches',
      image: 'assets/img/store-lifestyle.jpg',
      metrics: {
        todaySales: '$22,800',
        salesLift: '+11.3%',
        footfall: '2,650',
        footfallLift: '+6.8%',
        avgDwell: '31.2 min',
        dwellLift: '+2.9%',
        conversion: '26.1%',
        conversionLift: '+1.4%',
        queueAvg: '2.1 min',
        inventoryHealth: '95.2%',
        activeStaff: 12,
        sensorsOnline: '20 / 20'
      }
    }
  ],

  // Real-time checkout counters
  checkoutCounters: [
    {
      id: 1,
      name: 'Counter 01 - Express',
      type: 'Express (< 10 items)',
      cashier: 'Maya Patel (Senior)',
      status: 'Optimal',
      queueLength: 2,
      avgWait: '1.2 min',
      scansPerMin: 28,
      isBottleneck: false
    },
    {
      id: 2,
      name: 'Counter 02 - Standard',
      type: 'Full Basket',
      cashier: 'David Kim',
      status: 'Busy',
      queueLength: 4,
      avgWait: '3.1 min',
      scansPerMin: 22,
      isBottleneck: false
    },
    {
      id: 3,
      name: 'Counter 03 - Fast Track',
      type: 'Contactless & Mobile',
      cashier: 'Elena Rossi',
      status: 'Optimal',
      queueLength: 1,
      avgWait: '0.8 min',
      scansPerMin: 32,
      isBottleneck: false
    },
    {
      id: 4,
      name: 'Counter 04 - Standard',
      type: 'Full Basket',
      cashier: 'James Wright',
      status: 'Surge Alert',
      queueLength: 6,
      avgWait: '4.8 min',
      scansPerMin: 18,
      isBottleneck: true
    },
    {
      id: 5,
      name: 'Counter 05 - Self-Checkout A',
      type: 'Assisted Digital Bay',
      cashier: 'AI Host Terminal #1',
      status: 'Optimal',
      queueLength: 2,
      avgWait: '1.4 min',
      scansPerMin: 26,
      isBottleneck: false
    },
    {
      id: 6,
      name: 'Counter 06 - Self-Checkout B',
      type: 'Assisted Digital Bay',
      cashier: 'AI Host Terminal #2',
      status: 'Optimal',
      queueLength: 3,
      avgWait: '1.7 min',
      scansPerMin: 24,
      isBottleneck: false
    }
  ],

  // Store floorplan zones for heatmap intelligence
  storeZones: [
    {
      id: 'zone-entry',
      name: 'Main Atrium Entrance',
      traffic: 'Very High',
      footfall: '3,840 visitors',
      dwell: '1.8 mins',
      conversionContribution: '100% Transit',
      densityClass: 'zone-density-high',
      gridArea: '1 / 1 / 2 / 3',
      alert: 'Smooth ingress flow'
    },
    {
      id: 'zone-promotions',
      name: 'Seasonal Feature End-Caps',
      traffic: 'High',
      footfall: '2,920 visitors',
      dwell: '6.4 mins',
      conversionContribution: '34.8% Basket Add',
      densityClass: 'zone-density-high',
      gridArea: '1 / 3 / 2 / 5',
      alert: 'High interaction rate on Fall Promo'
    },
    {
      id: 'zone-highvalue',
      name: 'Curated Showcase Pavilion',
      traffic: 'Medium',
      footfall: '1,420 visitors',
      dwell: '9.2 mins',
      conversionContribution: '28.4% High Margin',
      densityClass: 'zone-density-medium',
      gridArea: '1 / 5 / 3 / 7',
      alert: 'High dwell / Consultation ready'
    },
    {
      id: 'zone-aisle-a',
      name: 'Core Aisle A - Essentials',
      traffic: 'High',
      footfall: '2,780 visitors',
      dwell: '4.8 mins',
      conversionContribution: '42.1% Unit Velocity',
      densityClass: 'zone-density-high',
      gridArea: '2 / 1 / 4 / 3',
      alert: 'Steady turnover velocity'
    },
    {
      id: 'zone-aisle-b',
      name: 'Core Aisle B - Specialty',
      traffic: 'Medium',
      footfall: '1,890 visitors',
      dwell: '5.2 mins',
      conversionContribution: '22.0% Cross-Sell',
      densityClass: 'zone-density-medium',
      gridArea: '2 / 3 / 4 / 5',
      alert: 'Restock scheduled for 18:00'
    },
    {
      id: 'zone-consult',
      name: 'Fitting & Consultation Hub',
      traffic: 'Low-Medium',
      footfall: '940 visitors',
      dwell: '14.5 mins',
      conversionContribution: '68.2% Direct Purchase',
      densityClass: 'zone-density-medium',
      gridArea: '3 / 5 / 4 / 7',
      alert: 'Fitting room capacity 85%'
    },
    {
      id: 'zone-checkout',
      name: 'Smart Checkout Concourse',
      traffic: 'High',
      footfall: '2,140 buyers',
      dwell: '2.4 mins',
      conversionContribution: 'Final Settlement',
      densityClass: 'zone-density-high',
      gridArea: '4 / 1 / 5 / 5',
      alert: 'Counter 04 assisted rebalance'
    },
    {
      id: 'zone-exit',
      name: 'Customer Service & Exit Portal',
      traffic: 'Moderate',
      footfall: '3,840 shoppers',
      dwell: '1.2 mins',
      conversionContribution: 'Loyalty Check',
      densityClass: 'zone-density-cool',
      gridArea: '4 / 5 / 5 / 7',
      alert: 'Sensor stream 100% calibrated'
    }
  ],

  // Inventory Intelligence & Stock items
  inventoryItems: [
    {
      sku: 'SL-7821',
      name: 'Artisan Cold Brew Reserve 750ml',
      category: 'Beverage & Gourmet',
      shelf: 'Aisle 2 - Bay C4',
      stock: 14,
      threshold: 25,
      status: 'Low Stock',
      velocity: 'Fast (18 / hr)',
      statusClass: 'text-amber-700 bg-amber-50 border-amber-200',
      action: 'Auto-Restock Dispatched'
    },
    {
      sku: 'SL-9402',
      name: 'Organic Hass Avocado 4-Pack',
      category: 'Fresh Produce',
      shelf: 'Chilled Display Bay 1',
      stock: 6,
      threshold: 30,
      status: 'Critical Alert',
      velocity: 'Urgent (24 / hr)',
      statusClass: 'text-rose-700 bg-rose-50 border-rose-200',
      action: 'Warehouse Transfer Req.'
    },
    {
      sku: 'SL-4311',
      name: 'Nordic Ceramic Coffee Carafe',
      category: 'Lifestyle & Kitchen',
      shelf: 'Lifestyle Display Table 2',
      stock: 48,
      threshold: 15,
      status: 'Optimal',
      velocity: 'Moderate (4 / hr)',
      statusClass: 'text-emerald-700 bg-emerald-50 border-emerald-200',
      action: 'In Health'
    },
    {
      sku: 'SL-1188',
      name: 'Wireless ANC Earbuds Pro',
      category: 'Electronics & Audio',
      shelf: 'Secure Showcase 03',
      stock: 9,
      threshold: 12,
      status: 'Restock Warning',
      velocity: 'High Margin (3 / hr)',
      statusClass: 'text-amber-700 bg-amber-50 border-amber-200',
      action: 'Vault Re-order Ready'
    },
    {
      sku: 'SL-6540',
      name: 'Merino Wool Minimalist Pullover',
      category: 'Fashion & Apparel',
      shelf: 'Wall Fixture Zone B',
      stock: 62,
      threshold: 20,
      status: 'Overstock Risk',
      velocity: 'Slow (1 / hr)',
      statusClass: 'text-blue-700 bg-blue-50 border-blue-200',
      action: 'Promotion Recommended'
    },
    {
      sku: 'SL-3290',
      name: '18k Gold Minimalist Solitaire Chain',
      category: 'Jewellery & Luxury',
      shelf: 'VIP Vault Case 01',
      stock: 5,
      threshold: 4,
      status: 'Secure Level',
      velocity: 'High Value (1 / day)',
      statusClass: 'text-emerald-700 bg-emerald-50 border-emerald-200',
      action: 'Security Tagged'
    }
  ],

  // AI Prescriptive Recommendations
  aiInsights: [
    {
      id: 'insight-1',
      priority: 'High Priority',
      badgeClass: 'bg-rose-100 text-rose-800 border-rose-200',
      title: 'Checkout Queue Bottleneck Mitigation',
      impact: 'Reduces peak wait times by 2.8 mins & prevents cart drop-offs',
      projectedLift: '+$3,450 daily saved revenue',
      category: 'Queue Optimization',
      description: 'Footfall sensor forecast projects a 38% customer influx between 18:00 and 19:30. Counter 04 wait time currently exceeds SLA. Divert express basket customers to Counter 01 and deploy 1 floor supervisor to active checkout.',
      actionLabel: 'Deploy Rebalance Plan',
      applied: false
    },
    {
      id: 'insight-2',
      priority: 'Revenue Opportunity',
      badgeClass: 'bg-emerald-100 text-emerald-800 border-emerald-200',
      title: 'End-Cap Merchandising Optimization (Zone B)',
      impact: 'Lifts impulse cross-basket conversion by +14.2%',
      projectedLift: '+$4,820 weekly gross margin',
      category: 'Merchandising Intelligence',
      description: 'Shoppers browsing Specialty Coffee spend an average of 6.2 mins in Aisle 2 but frequently skip the breakfast condiment bay. Repositioning artisan spreads adjacent to Cold Brew will capitalize on high dwell affinity.',
      actionLabel: 'Apply Merchandising Shift',
      applied: false
    },
    {
      id: 'insight-3',
      priority: 'Floor Staffing',
      badgeClass: 'bg-mint-100 text-forest border-mint',
      title: 'Customer Consultation Conversion Boost',
      impact: 'Increases Showcase engagement-to-purchase from 18% to 27%',
      projectedLift: '+$6,100 high-ticket sales',
      category: 'Staff Allocation',
      description: 'Dwell time in the Curated Showcase is high (9.2 mins) but staff interaction is currently under 12%. Transitioning 2 team members from restocking to interactive customer greeting will lift conversion immediately.',
      actionLabel: 'Reassign 2 Floor Staff',
      applied: false
    },
    {
      id: 'insight-4',
      priority: 'Stock Health',
      badgeClass: 'bg-amber-100 text-amber-800 border-amber-200',
      title: 'Prevent Stockout on Fast-Moving Hass Avocados',
      impact: 'Avoids 45 estimated lost sales before closing',
      projectedLift: '+$580 protected revenue',
      category: 'Inventory Velocity',
      description: 'Depletion velocity is 24 units/hour. Current stock is 6 units. Automated PO has been prepared for Central Logistics transfer arriving at 17:15.',
      actionLabel: 'Confirm Emergency PO',
      applied: false
    }
  ],

  // Live real-time store activity stream
  activityLogs: [
    { time: 'Just now', text: 'Checkout Counter 01 completed 4 contactless transactions in 2 mins', type: 'info' },
    { time: '2m ago', text: 'Footfall surge detected at Main Atrium Entrance (+38 shoppers)', type: 'traffic' },
    { time: '5m ago', text: 'Counter 04 queue reached 6 persons; AI recommendation alerted supervisor', type: 'warning' },
    { time: '9m ago', text: 'Critical stock alert: Organic Hass Avocado 4-Pack reached 6 units', type: 'stock' },
    { time: '14m ago', text: 'High dwell time event recorded in Curated Showcase Pavilion (9.2 min avg)', type: 'insight' },
    { time: '21m ago', text: 'Sensors 18 and 19 auto-calibrated for evening lighting shift', type: 'system' }
  ],

  // Detailed KPI Camera Views & Telemetry Models
  kpiCameraDetails: {
    sales: {
      id: 'sales',
      kpiTitle: "Today's Sales & Revenue Telemetry",
      metricValue: "$38,420",
      trendText: "+14.8% vs yesterday",
      trendPositive: true,
      cameraName: "Checkout Concourse Optical Stream",
      cameraId: "CAM-04-POS",
      altCameraName: "POS Terminal 01 Close-Up Lens",
      altCameraId: "CAM-04-CLOSE",
      altCameraImage: "assets/img/cam-sales-alt.jpg",
      zone: "Zone 7 – Billing & Settlement Corridor",
      status: "ONLINE • 1080P/60FPS • AI Optical Vision",
      cameraImage: "assets/img/cam-sales-primary.jpg",
      currentActivity: "High transaction throughput at Counter 01 & 03. Average ticket size: $29.92. Cashless tap-to-pay velocity: 74%.",
      totalSales: "$38,420",
      transactionsCount: "1,284 Transactions",
      avgTicket: "$29.92",
      salesTrend: "+14.8% Day-over-Day, +21.2% vs. 7-Day Baseline",
      hourlyData: {
        labels: ['09:00', '11:00', '13:00', '15:00', '17:00', '18:00', '19:00', '20:00', '21:00'],
        values: [1800, 3200, 4100, 3900, 5600, 6800, 6100, 4200, 2720]
      },
      categories: [
        { name: "Produce & Fresh", sales: "$13,060", share: "34%", lift: "+16.2%" },
        { name: "Gourmet Pantry", sales: "$9,990", share: "26%", lift: "+12.8%" },
        { name: "Chilled & Dairy", sales: "$6,910", share: "18%", lift: "+9.4%" },
        { name: "Organic Bakery", sales: "$4,610", share: "12%", lift: "+18.1%" },
        { name: "Beverages & Coffee", sales: "$3,850", share: "10%", lift: "+22.5%" }
      ],
      recentTransactions: [
        { id: "TX-9041", time: "Just now", items: "4 Items", total: "$48.50", counter: "Lane 01", type: "Contactless Card" },
        { id: "TX-9040", time: "1m ago", items: "9 Items", total: "$112.40", counter: "Lane 03", type: "Mobile NFC" },
        { id: "TX-9039", time: "2m ago", items: "2 Items", total: "$18.20", counter: "Lane 05 (Self)", type: "Digital QR" },
        { id: "TX-9038", time: "4m ago", items: "6 Items", total: "$64.90", counter: "Lane 02", type: "Chip & PIN" }
      ]
    },

    footfall: {
      id: 'footfall',
      kpiTitle: "Shopper Footfall & Traffic Intelligence",
      metricValue: "3,840 Visitors",
      trendText: "+9.2% vs 7-day average",
      trendPositive: true,
      cameraName: "Main Atrium Entrance Surveillance",
      cameraId: "CAM-01-ENTRANCE",
      altCameraName: "Central Shopping Aisle Concourse",
      altCameraId: "CAM-02-AISLE",
      altCameraImage: "assets/img/cam-footfall-alt.jpg",
      zone: "Zone 1 – Main Atrium Entrance & Turnstiles",
      status: "ONLINE • LiDAR Ingress Stream 100% Calibrated",
      cameraImage: "assets/img/cam-footfall-primary.jpg",
      currentActivity: "Ingress pace steady. Current entry rate: 42 shoppers / 15 mins. Turnstile clearance rate: 1.4s per customer.",
      currentShoppers: "342 Active Shoppers In-Store",
      totalVisitors: "3,840 Shoppers Today",
      peakTime: "18:00 – 19:30 (Peak: 1,020 visitors/hr)",
      hourlyData: {
        labels: ['09:00', '11:00', '13:00', '15:00', '17:00', '18:00', '19:00', '20:00', '21:00'],
        values: [120, 380, 480, 510, 890, 1020, 780, 490, 210]
      },
      zones: [
        { name: "Zone 1: Main Atrium Ingress", visitors: "3,840", share: "100%", status: "Peak Flow" },
        { name: "Zone 2: Seasonal Promotions", visitors: "2,920", share: "76.0%", status: "High Engagement" },
        { name: "Zone 4: Core Aisle A (Essentials)", visitors: "2,780", share: "72.4%", status: "High Velocity" },
        { name: "Zone 7: Checkout Concourse", visitors: "2,140", share: "55.7%", status: "Settlement Concourse" },
        { name: "Zone 5: Core Aisle B (Specialty)", visitors: "1,890", share: "49.2%", status: "Balanced" },
        { name: "Zone 3: Curated Showcase", visitors: "1,420", share: "37.0%", status: "VIP Dwell" }
      ]
    },

    dwell: {
      id: 'dwell',
      kpiTitle: "Shopper Dwell Time & Shelf Engagement",
      metricValue: "24.6 mins",
      trendText: "+3.4% engagement lift",
      trendPositive: true,
      cameraName: "Aisle & Feature Display Optical Sensor",
      cameraId: "CAM-08-AISLE",
      altCameraName: "Curated Product Feature Section",
      altCameraId: "CAM-09-PAVILION",
      altCameraImage: "assets/img/cam-dwell-alt.jpg",
      zone: "Zone 2 – Seasonal Promotions & Feature End-Caps",
      status: "ONLINE • Optical Gaze & Dwell AI Active",
      cameraImage: "assets/img/cam-dwell-primary.jpg",
      currentActivity: "High dwell time recorded at Fall Feature Display (6.4m avg). Product pickup-to-browse index: 68%.",
      zoneDwellTimes: [
        { zone: "Fitting & Consultation Hub", avgTime: "14.5 mins", traffic: "Moderate", engagement: "High (68%)" },
        { zone: "Curated Showcase Pavilion", avgTime: "9.2 mins", traffic: "Medium", engagement: "Very High (82%)" },
        { zone: "Seasonal Feature End-Caps", avgTime: "6.4 mins", traffic: "High", engagement: "High (74%)" },
        { zone: "Core Aisle B (Specialty Foods)", avgTime: "5.2 mins", traffic: "Medium", engagement: "Balanced (58%)" },
        { zone: "Core Aisle A (Daily Essentials)", avgTime: "4.8 mins", traffic: "High", engagement: "Fast (46%)" },
        { zone: "Smart Checkout Concourse", avgTime: "2.4 mins", traffic: "High", engagement: "Transit (SLA)" }
      ],
      mostVisitedSections: [
        { section: "1. Seasonal Promo End-Caps", dwell: "6.4 min", footfall: "2,920 visitors" },
        { section: "2. Organic Produce Wall", dwell: "5.1 min", footfall: "2,780 visitors" },
        { section: "3. Chilled Gourmet Deli", dwell: "5.8 min", footfall: "1,890 visitors" },
        { section: "4. Artisan Bakery Table", dwell: "4.2 min", footfall: "1,640 visitors" }
      ],
      histogram: [
        { label: "< 5 mins (Quick Transit)", pct: 14 },
        { label: "5 – 15 mins (Targeted Buy)", pct: 28 },
        { label: "15 – 30 mins (Core Grocery)", pct: 42 },
        { label: "> 30 mins (Extended Browse)", pct: 16 }
      ]
    },

    conversion: {
      id: 'conversion',
      kpiTitle: "Store Conversion Rate & Funnel Intelligence",
      metricValue: "28.4%",
      trendText: "+2.1% basket closes",
      trendPositive: true,
      cameraName: "Exit Corridor & Checkout Concourse Vision",
      cameraId: "CAM-06-EXIT",
      altCameraName: "Store Front & Exit Flow Optical Sensor",
      altCameraId: "CAM-07-EXIT-B",
      altCameraImage: "assets/img/cam-conversion-alt.jpg",
      zone: "Zone 8 – Customer Service & Store Exit Corridor",
      status: "ONLINE • Cart Tracking AI Model Active",
      cameraImage: "assets/img/cam-conversion-primary.jpg",
      currentActivity: "28.4% of total entering visitors completed paid transactions. Highest category conversion observed in fresh produce (41%).",
      funnel: {
        passersby: "8,940 Store Passersby",
        entered: "3,840 Store Entrants (42.9% Window Conversion)",
        engaged: "2,920 Product Interactions (76.0% Browse Rate)",
        settled: "1,090 Completed Transactions (28.4% Purchase Rate)"
      },
      timeOfDayConversion: [
        { time: "Morning (09:00 - 12:00)", rate: "24.2%", status: "Routine Grocery" },
        { time: "Midday (12:00 - 15:00)", rate: "26.8%", status: "Lunch & Pantry" },
        { time: "Evening Peak (17:00 - 20:00)", rate: "33.6%", status: "High Basket Intent" },
        { time: "Night (20:00 - 22:00)", rate: "22.0%", status: "Express Essentials" }
      ],
      conversionFactors: [
        { factor: "Promotional Signage Visibility", impact: "+4.8% Lift", score: "High" },
        { factor: "Staff Floor Assistance Availability", impact: "+6.2% Lift", score: "High" },
        { factor: "Checkout Queue Wait Under 2 Mins", impact: "+3.9% Lift", score: "Optimal" }
      ]
    },

    checkout: {
      id: 'checkout',
      kpiTitle: "Checkout Concourse & Lane Queue Telemetry",
      metricValue: "1.9 mins",
      trendText: "Target SLA < 3.0 mins (Optimal)",
      trendPositive: true,
      cameraName: "Multi-Lane Checkout Surveillance Grid",
      cameraId: "CAM-05-QUEUE",
      altCameraName: "Overhead Multi-Lane Grid Perspective",
      altCameraId: "CAM-05-GRID",
      altCameraImage: "assets/img/cam-checkout-alt.jpg",
      zone: "Zone 7 – Checkout Concourse Lanes 01 to 06",
      status: "ONLINE • Queue Depth & Throughput Engine",
      cameraImage: "assets/img/cam-checkout-primary.jpg",
      currentActivity: "Counter 01 & 03 operating under 1.2 min wait. Counter 04 experiencing temporary 6-shopper surge. Rebalancing active.",
      activeCounters: "6 of 6 Lanes Active",
      avgWaitTime: "1.9 mins",
      lanes: [
        { lane: "Lane 01 (Express <10)", cashier: "Maya Patel (Senior)", queue: 2, wait: "1.2 min", scans: "28 / min", status: "Optimal", badgeClass: "badge-mint" },
        { lane: "Lane 02 (Full Basket)", cashier: "David Kim", queue: 4, wait: "3.1 min", scans: "22 / min", status: "Busy", badgeClass: "bg-amber-100 text-amber-800" },
        { lane: "Lane 03 (Fast Track NFC)", cashier: "Elena Rossi", queue: 1, wait: "0.8 min", scans: "32 / min", status: "Optimal", badgeClass: "badge-mint" },
        { lane: "Lane 04 (Full Basket)", cashier: "James Wright", queue: 6, wait: "4.8 min", scans: "18 / min", status: "Surge Warning", badgeClass: "bg-rose-100 text-rose-800" },
        { lane: "Lane 05 (Self-Checkout A)", cashier: "AI Terminal #1", queue: 2, wait: "1.4 min", scans: "26 / min", status: "Optimal", badgeClass: "badge-mint" },
        { lane: "Lane 06 (Self-Checkout B)", cashier: "AI Terminal #2", queue: 3, wait: "1.7 min", scans: "24 / min", status: "Optimal", badgeClass: "badge-mint" }
      ],
      bottleneckAlert: "Lane 04 wait time currently 4.8 min. AI recommendation generated to open roaming assistance."
    },

    inventory: {
      id: 'inventory',
      kpiTitle: "Shelf Availability & Inventory Health Stream",
      metricValue: "96.4%",
      trendText: "1 low-stock alert • Optimal SLA",
      trendPositive: true,
      cameraName: "Shelf Facing & Stock Gap Optical Sensor",
      cameraId: "CAM-11-SHELF",
      altCameraName: "Gourmet Produce Display Island Lens",
      altCameraId: "CAM-12-ISLAND",
      altCameraImage: "assets/img/cam-inventory-alt.jpg",
      zone: "Zone 4 – Fresh Produce & Grocery Displays",
      status: "ONLINE • Real-time Planogram & Stock Vision",
      cameraImage: "assets/img/cam-inventory-primary.jpg",
      currentActivity: "Shelf fill rate 96.4%. 1 critical replenishment alert: Organic Hass Avocado (6 units). Automated logistics PO verified.",
      shelfAvailability: "96.4% Shelf Fill Rate",
      emptyGaps: "0 Gaps (Auto-facing vision active)",
      lowStockList: [
        { item: "Organic Hass Avocado 4-Pack", sku: "SL-9402", stock: "6 / 30", status: "Critical Alert", velocity: "24 / hr", badge: "bg-rose-100 text-rose-800" },
        { item: "Artisan Cold Brew Reserve 750ml", sku: "SL-7821", stock: "14 / 25", status: "Low Stock", velocity: "18 / hr", badge: "bg-amber-100 text-amber-800" },
        { item: "Wireless ANC Earbuds Pro", sku: "SL-1188", stock: "9 / 12", status: "Restock Warning", velocity: "3 / hr", badge: "bg-amber-100 text-amber-800" }
      ],
      categoryStatus: [
        { category: "Fresh Produce", health: "92%", status: "Restock Active", progress: 92 },
        { category: "Gourmet Pantry", health: "98%", status: "Optimal", progress: 98 },
        { category: "Chilled & Dairy", health: "97%", status: "Optimal", progress: 97 },
        { category: "Organic Bakery", health: "95%", status: "Optimal", progress: 95 },
        { category: "Beverages & Coffee", health: "99%", status: "Optimal", progress: 99 }
      ]
    }
  },

  // ==========================================================================
  // EXPIRY & WASTE INTELLIGENCE DATASET
  // Sophisticated Burgundy, Charcoal, and Warm Ivory Analytics Suite
  // ==========================================================================
  expiryWaste: {
    metrics: {
      expiredProducts: 18,
      expiredValue: "$428.50",
      expiredTrend: "+2 from yesterday • Immediate disposal / compost routing",
      expiringSoon: 46,
      expiringSoonValue: "$1,280.00",
      expiringSoonWindow: "Critical 72-Hour Window",
      potentialWasteSaved: "$14,820.00",
      potentialWasteSavedLift: "+31.4% vs last mo via dynamic markdown & FEFO",
      wasteReduction: "-34.2%",
      wasteReductionBaseline: "Shrinkage down from 4.80% to 3.16% of GMV",
      fefoCompliance: "94.6%",
      markdownSellthrough: "78.4%"
    },

    // Detailed products tracking inventory
    products: [
      {
        id: "EXP-101",
        name: "Organic Hass Avocados (4-Pack)",
        category: "Fresh Produce",
        sku: "PROD-AVO-4P",
        batchId: "LOT-2026-AV48",
        location: "Aisle 2 - Island Bin 04",
        quantity: 24,
        unit: "packs",
        costPrice: 2.80,
        retailPrice: 4.99,
        expiryDate: "2026-11-24",
        daysRemaining: 0,
        status: "critical",
        salesVelocity: 4.5,
        projectedWaste: 18,
        wasteRiskScore: 92,
        action: "Apply 35% Markdown",
        image: "assets/img/prod-avocado.jpg"
      },
      {
        id: "EXP-102",
        name: "Farm Fresh Organic Whole Milk 1L",
        category: "Dairy & Chilled",
        sku: "DAIR-MLK-1L",
        batchId: "LOT-2026-MK12",
        location: "Cooler Wall - Shelf 02",
        quantity: 36,
        unit: "bottles",
        costPrice: 1.60,
        retailPrice: 3.29,
        expiryDate: "2026-11-25",
        daysRemaining: 1,
        status: "critical",
        salesVelocity: 14.0,
        projectedWaste: 22,
        wasteRiskScore: 84,
        action: "FEFO Front Rotation",
        image: "assets/img/prod-milk.jpg"
      },
      {
        id: "EXP-103",
        name: "Artisanal Country Sourdough Loaf",
        category: "Artisan Bakery",
        sku: "BAKE-SRD-800",
        batchId: "LOT-2026-SD09",
        location: "Bakery Aisle - Table 01",
        quantity: 19,
        unit: "loaves",
        costPrice: 1.90,
        retailPrice: 5.50,
        expiryDate: "2026-11-24",
        daysRemaining: 0,
        status: "critical",
        salesVelocity: 6.0,
        projectedWaste: 13,
        wasteRiskScore: 95,
        action: "Flash 40% Markdown",
        image: "assets/img/prod-sourdough.jpg"
      },
      {
        id: "EXP-104",
        name: "Greek Strained Honey Yogurt 500g",
        category: "Dairy & Chilled",
        sku: "DAIR-YGT-500",
        batchId: "LOT-2026-YG33",
        location: "Cooler Wall - Shelf 04",
        quantity: 28,
        unit: "tubs",
        costPrice: 2.20,
        retailPrice: 4.80,
        expiryDate: "2026-11-26",
        daysRemaining: 2,
        status: "warning",
        salesVelocity: 7.2,
        projectedWaste: 14,
        wasteRiskScore: 68,
        action: "Bundle Discount 20%",
        image: "assets/img/prod-yogurt.jpg"
      },
      {
        id: "EXP-105",
        name: "Fresh Wild Atlantic Salmon Fillet",
        category: "Meat & Seafood",
        sku: "SEAF-SAL-300",
        batchId: "LOT-2026-SL04",
        location: "Seafood Counter - Ice Bed 01",
        quantity: 14,
        unit: "fillets",
        costPrice: 6.50,
        retailPrice: 12.99,
        expiryDate: "2026-11-25",
        daysRemaining: 1,
        status: "critical",
        salesVelocity: 5.0,
        projectedWaste: 9,
        wasteRiskScore: 89,
        action: "Chef Special Markdown",
        image: "assets/img/prod-salmon.jpg"
      },
      {
        id: "EXP-106",
        name: "Organic Sweet Strawberries 400g",
        category: "Fresh Produce",
        sku: "PROD-STR-400",
        batchId: "LOT-2026-SB22",
        location: "Aisle 1 - Chilled Wall 03",
        quantity: 42,
        unit: "punnets",
        costPrice: 2.10,
        retailPrice: 4.49,
        expiryDate: "2026-11-26",
        daysRemaining: 2,
        status: "warning",
        salesVelocity: 12.0,
        projectedWaste: 18,
        wasteRiskScore: 64,
        action: "Promotional End-Cap",
        image: "assets/img/prod-berries.jpg"
      },
      {
        id: "EXP-107",
        name: "Aged Gouda Reserve Wheel Cut",
        category: "Dairy & Chilled",
        sku: "DELI-GOU-250",
        batchId: "LOT-2026-GD88",
        location: "Artisan Deli - Case 02",
        quantity: 16,
        unit: "wedges",
        costPrice: 4.00,
        retailPrice: 8.75,
        expiryDate: "2026-11-27",
        daysRemaining: 3,
        status: "warning",
        salesVelocity: 3.1,
        projectedWaste: 7,
        wasteRiskScore: 58,
        action: "Wine Cross-Merchandise",
        image: "assets/img/prod-cheese.jpg"
      },
      {
        id: "EXP-108",
        name: "Cold Brew Single Origin Reserve 750ml",
        category: "Beverages",
        sku: "BEV-CBR-750",
        batchId: "LOT-2026-CB19",
        location: "Grab & Go Cooler 02",
        quantity: 32,
        unit: "bottles",
        costPrice: 2.40,
        retailPrice: 5.95,
        expiryDate: "2026-11-29",
        daysRemaining: 5,
        status: "safe",
        salesVelocity: 6.8,
        projectedWaste: 0,
        wasteRiskScore: 18,
        action: "Optimal Velocity",
        image: "assets/img/prod-coldbrew.jpg"
      },
      {
        id: "EXP-109",
        name: "All-Butter French Croissants (4-Pack)",
        category: "Artisan Bakery",
        sku: "BAKE-CRS-4PK",
        batchId: "LOT-2026-CR07",
        location: "Bakery Aisle - Tray 02",
        quantity: 15,
        unit: "packs",
        costPrice: 1.80,
        retailPrice: 4.25,
        expiryDate: "2026-11-24",
        daysRemaining: 0,
        status: "critical",
        salesVelocity: 8.0,
        projectedWaste: 7,
        wasteRiskScore: 82,
        action: "Coffee Combo Deal",
        image: "assets/img/prod-croissant.jpg"
      },
      {
        id: "EXP-110",
        name: "Mediterranean Quinoa Salad Bowl",
        category: "Prepared Deli",
        sku: "DELI-SLD-350",
        batchId: "LOT-2026-MD15",
        location: "Prepared Meals Grab & Go",
        quantity: 22,
        unit: "bowls",
        costPrice: 3.10,
        retailPrice: 7.20,
        expiryDate: "2026-11-25",
        daysRemaining: 1,
        status: "critical",
        salesVelocity: 9.5,
        projectedWaste: 12,
        wasteRiskScore: 88,
        action: "Lunch Rush Markdown 30%",
        image: "assets/img/prod-salad.jpg"
      }
    ],

    // Smart Stock Rotation directives (FEFO - First Expired, First Out)
    fefoDirectives: [
      {
        id: "FEFO-101",
        product: "Farm Fresh Organic Whole Milk 1L",
        category: "Dairy & Chilled",
        zone: "Dairy Chiller - Lane 04",
        frontBatch: { lot: "LOT-2026-MK12", exp: "Nov 25 (Tomorrow)", qty: 36, status: "Needs Pull" },
        rearBatch: { lot: "LOT-2026-MK19", exp: "Dec 02 (8 Days)", qty: 64, status: "Move Behind" },
        action: "Shift 36 bottles of LOT-2026-MK12 to front-facing shelf; relocate LOT-2026-MK19 to rear overflow cooler.",
        severity: "Immediate",
        assignedTo: "Maya Patel (Dairy Lead)",
        status: "pending"
      },
      {
        id: "FEFO-102",
        product: "Organic Hass Avocados (4-Pack)",
        category: "Fresh Produce",
        zone: "Produce Island 02",
        frontBatch: { lot: "LOT-2026-AV48", exp: "Today (Nov 24)", qty: 24, status: "Immediate Clearance" },
        rearBatch: { lot: "LOT-2026-AV52", exp: "Nov 29 (5 Days)", qty: 48, status: "Stage Behind" },
        action: "Place LOT-2026-AV48 in front quick-grab bins with 35% discount tags; hold LOT-2026-AV52 in ambient storage.",
        severity: "Immediate",
        assignedTo: "David Kim (Produce Supervisor)",
        status: "pending"
      },
      {
        id: "FEFO-103",
        product: "Greek Strained Honey Yogurt 500g",
        category: "Dairy & Chilled",
        zone: "Dairy Wall - Shelf 04",
        frontBatch: { lot: "LOT-2026-YG33", exp: "Nov 26 (2 Days)", qty: 28, status: "Rotate Forward" },
        rearBatch: { lot: "LOT-2026-YG45", exp: "Dec 06 (12 Days)", qty: 50, status: "Move Rear" },
        action: "Ensure 28 tubs of LOT-2026-YG33 occupy primary facings before displaying LOT-2026-YG45.",
        severity: "Scheduled",
        assignedTo: "Floor Team B",
        status: "pending"
      },
      {
        id: "FEFO-104",
        product: "Mediterranean Quinoa Salad Bowl",
        category: "Prepared Deli",
        zone: "Grab & Go Prepared Deli",
        frontBatch: { lot: "LOT-2026-MD15", exp: "Nov 25 (Tomorrow)", qty: 22, status: "Front Facings" },
        rearBatch: { lot: "LOT-2026-MD21", exp: "Nov 28 (4 Days)", qty: 30, status: "Upper Tier" },
        action: "Prioritize front checkout display positioning for LOT-2026-MD15.",
        severity: "Scheduled",
        assignedTo: "Elena Rossi (Deli Lead)",
        status: "completed"
      }
    ],

    // Analytics time-series & breakdown
    wasteAnalytics: {
      daily: {
        labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
        wasteIncurred: [142, 118, 95, 128, 86, 74, 98],
        wasteSaved: [380, 420, 510, 460, 580, 620, 490]
      },
      weekly: {
        labels: ["Wk 41", "Wk 42", "Wk 43", "Wk 44", "Wk 45", "Wk 46", "Wk 47"],
        wasteIncurred: [980, 890, 810, 740, 680, 590, 510],
        wasteSaved: [2400, 2750, 3100, 3450, 3800, 4100, 4420]
      },
      monthly: {
        labels: ["May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov"],
        wasteIncurred: [4800, 4350, 3900, 3400, 2950, 2500, 2180],
        wasteSaved: [9200, 10400, 11600, 12800, 13700, 14200, 14820]
      },
      categoryBreakdown: {
        labels: ["Fresh Produce", "Dairy & Chilled", "Artisan Bakery", "Meat & Seafood", "Prepared Deli"],
        values: [34, 26, 18, 14, 8],
        colors: ["#6B1D2F", "#8E2B40", "#C27803", "#1F2421", "#62B895"]
      }
    },

    // Actionable AI Recommendations for Waste Reduction
    aiRecommendations: [
      {
        id: "REC-W01",
        title: "Dynamic Flash Markdown Execution",
        department: "Artisan Bakery & Prepared Deli",
        description: "Trigger automated 35% markdown tags on 19 Country Sourdough loaves and 15 Croissants before 17:00. Historical lift shows 88% sell-through within evening commute.",
        impact: "+$148.50 Recovered Revenue",
        feasibility: "Immediate One-Click Action",
        type: "markdown",
        badge: "Highest Immediate ROI"
      },
      {
        id: "REC-W02",
        title: "FEFO Cooler Shelf Repositioning",
        department: "Dairy & Chilled",
        description: "Optical sensors detected 36 milk cartons expiring tomorrow (LOT-2026-MK12) shadowed by 64 longer-dated cartons. Directing staff to reverse facing order.",
        impact: "$118.40 Spoilage Prevented",
        feasibility: "15 min Floor Task",
        type: "fefo",
        badge: "Operational Compliance"
      },
      {
        id: "REC-W03",
        title: "Algorithmic Supply Chain PO Trim",
        department: "Fresh Produce Procurement",
        description: "Overstock pattern detected for Hass Avocados over the past 3 supply cycles. Automatically reduce Friday re-order PO-9014 by 20% to align with weekly velocity.",
        impact: "-$320.00 Weekly Surplus Order",
        feasibility: "Automated ERP Sync",
        type: "procurement",
        badge: "Supply Chain Optimization"
      },
      {
        id: "REC-W04",
        title: "Zero-Waste Community Donation Routing",
        department: "Gourmet Deli & Prepared",
        description: "Package 12 chilled prepared bowls reaching 48h shelf life for regional food bank recovery partners. Generates verified ESG audit record & tax deduction receipt.",
        impact: "Zero Landfill • 100% ESG Compliance",
        feasibility: "Scheduled 16:30 Pickup",
        type: "donation",
        badge: "Social Impact & ESG"
      }
    ]
  }
};
