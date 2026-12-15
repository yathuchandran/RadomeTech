/**
 * Radome Technologies - Master Solutions & Products Catalog
 * Powers: Navbar Mega-Dropdown, Category Hubs, and Individual Product Pages
 */
window.RADOME_SOLUTIONS = {
  categories: [
    {
      id: 'aerospace-defence',
      code: '01',
      title: 'Aerospace & Defence Solutions',
      shortTitle: 'Aerospace & Defence',
      url: 'solutions/aerospace-defence.html',
      icon: 'plane',
      heroImage: 'assets/images/prohm_digital_twin.jpg',
      summary: 'Mission-critical predictive maintenance, flight safety assurance, avionics intelligence, and fleet readiness systems for military and commercial aviation.',
      highlights: ['Tail-Number Specific ML Diagnostics', 'DFDR / QAR & MIL-STD Telemetry', 'CORSIA & ICAO Emissions Compliance'],
      products: [
        {
          slug: 'prohm-defence',
          title: 'ProHM+ for Defence',
          badge: 'Mission Critical',
          icon: 'shield',
          image: 'assets/images/hero_radome_defense.jpg',
          tagline: 'AI-driven prognostic health management engineered for military airframes, rotorcraft, and tactical defense fleets.',
          overview: 'ProHM+ for Defence continuously ingests flight data recorder streams, engine telemetry, structural load spectra, and maintenance logs to forecast subsystem degradation before mission readiness is compromised. Built for air-gapped and secure defense environments, it empowers squadron engineers with tail-number specific Remaining Useful Life (RUL) intelligence.',
          metrics: [
            { label: 'Unscheduled Downtime', value: '-42%' },
            { label: 'Telemetry Latency', value: '<120 ms' },
            { label: 'Fleet Availability', value: '99.4%' }
          ],
          capabilities: [
            'Real-time turbine, gearbox, and hydraulic anomaly detection across harsh operational envelopes',
            'Automated structural fatigue & mission-profile exceedance tracking per tail number',
            'Air-gapped on-premise and tactical edge deployment with zero external cloud dependency',
            'Automated pre-flight & post-flight health sign-off workflows for squadron maintenance teams'
          ],
          architecture: [
            'Avionics & FDR Bus Ingestion (ARINC / MIL-STD-1553)',
            'Physics-Informed & Deep Learning RUL Prognostics',
            'Command Squadron Readiness Dashboard & Alerting'
          ]
        },
        {
          slug: 'prohm-civil',
          title: 'ProHM+ for Civil Aviation',
          badge: 'Commercial Fleets',
          icon: 'plane-takeoff',
          image: 'assets/images/prohm_digital_twin.jpg',
          tagline: 'Predictive aircraft health monitoring and AOG prevention for commercial airlines, MROs, and regional operators.',
          overview: 'ProHM+ for Civil Aviation acts as an intelligent co-pilot for airline engineering and MRO teams. By analyzing QAR, ACARS, and engine sensor telemetry in real time, the platform detects early-stage component wear, cuts Aircraft-on-Ground (AOG) delays, and aligns maintenance schedules with regulatory compliance.',
          metrics: [
            { label: 'AOG Incident Drop', value: '-38%' },
            { label: 'Aircrafts Onboarded', value: '21+' },
            { label: 'Diagnostic Precision', value: '99.2%' }
          ],
          capabilities: [
            'Engine EGT margin tracking, vibration trend forecasting, and bleed-air fault prediction',
            'Seamless integration with airline MRO planning and spare-parts inventory systems',
            'Automated Turnaround Health Reports delivered before aircraft touch down at hub gates',
            'Full audit trail compatible with DGCA, FAA, and EASA safety workflows'
          ],
          architecture: [
            'QAR / ACARS / Sensor Data Pipeline',
            'Multi-Aircraft Fleet Health Benchmarking Engine',
            'MRO Work-Order & Predictive Scheduling API'
          ]
        },
        {
          slug: 'apm',
          title: 'Aircraft Performance Monitoring (APM)',
          badge: 'Flight Efficiency',
          icon: 'gauge',
          image: 'assets/portfolio/home_portfolioimage1_FkjMu4A.jpg',
          tagline: 'Continuous fuel-burn optimization, aerodynamic drag degradation tracking, and ICAO/CORSIA analytics.',
          overview: 'Aircraft Performance Monitoring (APM) evaluates historical and live flight parameters—altitude profiles, Exhaust Gas Temperature (EGT), Mach number, and Fuel Flow—to quantify true airframe and engine efficiency over time. Airlines gain actionable guidance to curb fuel burn and meet global emissions targets.',
          metrics: [
            { label: 'Fuel Burn Savings', value: '3.8%' },
            { label: 'Compliance', value: 'CORSIA / ICAO' },
            { label: 'Parameter Coverage', value: '250+ Sensors' }
          ],
          capabilities: [
            'Airframe drag factor estimation and engine specific fuel consumption (SFC) drift analysis',
            'Tail-specific Cost Index and climb/cruise/descent profile recommendations',
            'Automated CORSIA & ICAO carbon emission reporting across fleet sectors',
            'Performance benchmarking across identical aircraft types and route pairs'
          ],
          architecture: [
            'Flight Envelope & Weather Correlation Layer',
            'Thermodynamic Baseline & ML Drift Models',
            'Fleet Fuel & Carbon Analytics Suite'
          ]
        },
        {
          slug: 'roc',
          title: 'Reliability and Operations Centre (ROC)',
          badge: 'Command & Control',
          icon: 'radar',
          image: 'assets/images/Home_into_image_g6czVqe.jpg',
          tagline: 'Unified fleet-wide command center uniting real-time reliability KPIs, dispatch readiness, and engineering triage.',
          overview: 'The Reliability and Operations Centre (ROC) serves as the nerve center for aviation engineering and dispatch operations. It consolidates alerts from AHM, APM, and FOQA into one prioritized command view—enabling rapid root-cause triage, spare readiness checks, and fleet-wide reliability governance.',
          metrics: [
            { label: 'Alert Triage Speed', value: '4.5x Faster' },
            { label: 'Dispatch Reliability', value: '99.6%' },
            { label: 'Live Fleet Sync', value: '24/7' }
          ],
          capabilities: [
            'Live fleet status map with severity-ranked fault trees and recommended MEL/CDL actions',
            'Component MTBF (Mean Time Between Failures) and ATA-chapter reliability heatmaps',
            'Cross-team escalation workflows connecting flight ops, line maintenance, and MRO',
            'Executive reliability KPI scorecards and recurring defect pattern detection'
          ],
          architecture: [
            'Streaming Telemetry Event Bus',
            'Root-Cause Correlation & Priority Engine',
            'Unified Multi-Role Operations Console'
          ]
        },
        {
          slug: 'foqa',
          title: 'Flight Operations Quality Assurance (FOQA)',
          badge: 'Flight Safety',
          icon: 'shield-check',
          image: 'assets/images/home_what_do_do_image_rnLdELy.jpg',
          tagline: 'Automated post-flight safety evaluation, exceedance detection, and unstable-approach risk analytics.',
          overview: 'FOQA consolidates flight data recorder streams, cockpit logs, and operational context to automatically monitor safety margins and SOP adherence across every flight phase. Safety officers uncover subtle operational risks early without manual data sifting.',
          metrics: [
            { label: 'Post-Flight Processing', value: '<4 mins' },
            { label: 'Exceedance Rules', value: '180+' },
            { label: 'Safety Audit Readiness', value: '100%' }
          ],
          capabilities: [
            'Automated detection of hard landings, unstable approaches, flap overspeed, and bank exceedances',
            '3D flight-path replay synchronized with control surface and engine telemetry',
            'AI clustering of precursor events across airports, runways, and approach vectors',
            'De-identified safety trend reports for pilot training and flight standards boards'
          ],
          architecture: [
            'FDR / QAR Binary Decoder & Synchronization',
            'Rule-Based + Unsupervised Anomaly Detector',
            '3D Flight Replay & Safety Governance Portal'
          ]
        },
        {
          slug: 'fms',
          title: 'Flight Management System (FMS) – Under Development',
          badge: 'Under Development',
          icon: 'compass',
          image: 'assets/portfolio/home_portfolioimage2_w3CROJK.jpg',
          tagline: 'Next-generation AI-assisted flight planning, dynamic trajectory optimization, and tactical navigation intelligence.',
          overview: 'Currently under active R&D within Radome Research & Labs, our next-generation Flight Management System (FMS) combines deterministic avionics path computation with adaptive AI trajectory optimization—accounting for real-time weather cells, airspace constraints, and aircraft health status.',
          metrics: [
            { label: 'Program Stage', value: 'R&D / Lab' },
            { label: 'Architecture', value: 'DO-178C Aligned' },
            { label: 'Target Gain', value: 'Optimal 4D Path' }
          ],
          capabilities: [
            '4D trajectory optimization balancing fuel burn, arrival windows, and turbulence avoidance',
            'Health-aware route & altitude adaptation informed by live ProHM+ diagnostics',
            'Deterministic fallback verification ensuring strict aerospace safety assurance',
            'Hardware-in-the-loop (HIL) avionics simulation testbed currently active in Bengaluru'
          ],
          architecture: [
            'Deterministic Navigation Core',
            'AI Weather & Fuel-Optimal Trajectory Advisor',
            'Avionics Simulation & HIL Verification Suite'
          ]
        }
      ]
    },
    {
      id: 'industrial-manufacturing',
      code: '02',
      title: 'Industrial & Manufacturing AI',
      shortTitle: 'Industrial & Manufacturing',
      url: 'solutions/industrial-manufacturing.html',
      icon: 'factory',
      heroImage: 'assets/images/industrial_ai_precision.jpg',
      summary: 'Zero-downtime OEE analytics, CNC & rotating machinery monitoring, closed-loop process AI, and live industrial Digital Twins.',
      highlights: ['CNC, Lathe, Press & Process Line AI', 'OPC-UA / MQTT / PLC Edge Native', 'Real-Time OEE & Thermal Control'],
      products: [
        {
          slug: 'prohm-oee',
          title: 'ProHM+ – OEE Monitoring of Machines',
          badge: 'Shop-Floor OEE',
          icon: 'activity',
          image: 'assets/images/industrial_ai_precision.jpg',
          tagline: 'Real-time Overall Equipment Effectiveness (OEE) intelligence tracking Availability, Performance, and Quality.',
          overview: 'ProHM+ – OEE Monitoring connects directly to PLCs, SCADA, and industrial IoT gateways to eliminate blind spots on the factory floor. Plant managers gain live visibility into micro-stoppages, cycle-time drift, and shift-level losses across lines and plants.',
          metrics: [
            { label: 'OEE Lift', value: '+18%' },
            { label: 'Unplanned Stops', value: '-35%' },
            { label: 'Shift Reporting', value: 'Automated' }
          ],
          capabilities: [
            'Automated Availability, Performance, and Quality loss breakdown per machine and shift',
            'Root-cause tagging for micro-stoppages, changeover delays, and bottleneck stations',
            'Andon TV & mobile supervisor alerts for immediate line intervention',
            'Multi-plant OEE benchmarking and ERP/MES integration'
          ],
          architecture: [
            'PLC / OPC-UA / Modbus Edge Collectors',
            'Real-Time Cycle & Downtime Classifier',
            'Plant OEE Command & Shift Analytics'
          ]
        },
        {
          slug: 'machine-performance',
          title: 'Machine Performance Monitoring',
          badge: 'Asset Health',
          icon: 'cpu',
          image: 'assets/portfolio/home_portfolioimage3_eZxdTgD.jpg',
          tagline: 'High-frequency vibration, spindle load, current signature, and thermal health diagnostics for industrial assets.',
          overview: 'Engineered for CNCs, compressors, pumps, turbines, and heavy presses, Machine Performance Monitoring transforms raw sensor streams into early bearing, gear, and tool-wear warnings—allowing maintenance teams to intervene during planned windows.',
          metrics: [
            { label: 'Bearing Fault Lead', value: '14–30 Days' },
            { label: 'Scrap Reduction', value: '-28%' },
            { label: 'Sampling Rate', value: 'Up to 25 kHz' }
          ],
          capabilities: [
            'FFT spectral vibration analysis, motor current signature analysis (MCSA), and thermal drift detection',
            'Tool-wear & chatter prediction on precision CNC spindles before part rejection occurs',
            'Automated health scoring and maintenance ticket generation',
            'Zero-disruption retrofit onto legacy and modern machine controllers'
          ],
          architecture: [
            'High-Frequency Edge Gateway',
            'Time-Series & Spectral Anomaly Models',
            'Asset Health & Maintenance Workbench'
          ]
        },
        {
          slug: 'industrial-ai',
          title: 'Industrial AI Applications',
          badge: 'Closed-Loop AI',
          icon: 'sliders',
          image: 'assets/portfolio/home_portfolioimage4_i7ivexS.jpg',
          tagline: 'Custom ML, computer vision, and closed-loop process optimization for manufacturing and process industries.',
          overview: 'From automated optical quality inspection to closed-loop thermal and chemical process control, Radome builds bespoke Industrial AI Applications that optimize yield, energy intensity, and product consistency at production scale.',
          metrics: [
            { label: 'Yield Improvement', value: '+6.4%' },
            { label: 'Energy Savings', value: '12%' },
            { label: 'Inspection Speed', value: '<40 ms' }
          ],
          capabilities: [
            'Closed-loop setpoint optimization for kilns, boilers, extrusion, and refining lines',
            'High-speed surface defect & assembly verification using industrial edge cameras',
            'Energy consumption anomaly detection and peak-load optimization',
            'GenAI co-pilot over SOPs, maintenance manuals, and historical fault logs'
          ],
          architecture: [
            'Edge Inference & Vision Appliance',
            'Multi-Variable Process Optimization Models',
            'Operator Decision & GenAI Co-Pilot UI'
          ]
        },
        {
          slug: 'digital-twin',
          title: 'Digital Twin',
          badge: 'Simulation & Twin',
          icon: 'layers',
          image: 'assets/images/prohm_digital_twin.jpg',
          tagline: 'Live physics-and-AI virtual replicas of equipment, production lines, and complex operational systems.',
          overview: 'Radome’s Digital Twin platform fuses real-time IIoT telemetry with physics-informed ML models to create an interactive live mirror of your physical assets—enabling what-if stress testing, bottleneck simulation, and predictive scenario planning without risking live production.',
          metrics: [
            { label: 'Sync Latency', value: 'Sub-Second' },
            { label: 'What-If Accuracy', value: '96.5%' },
            { label: 'Deployment', value: 'On-Prem / Cloud' }
          ],
          capabilities: [
            'Live bidirectional telemetry sync mapping sensor states onto 3D/schematic asset models',
            'What-if simulation for throughput changes, thermal loads, and maintenance deferrals',
            'Virtual sensor inference estimating unmeasured internal stresses and temperatures',
            'Unified engineering sandbox for testing control logic before plant rollout'
          ],
          architecture: [
            'Telemetry Ingestion & State Store',
            'Physics-Informed Neural Surrogate Engine',
            'Interactive 3D/Schematic Twin Visualization'
          ]
        }
      ]
    },
    {
      id: 'automotive-tyre',
      code: '03',
      title: 'Automotive & Tyre AI Solutions',
      shortTitle: 'Automotive & Tyre AI',
      url: 'solutions/automotive-tyre.html',
      icon: 'disc',
      heroImage: 'assets/portfolio/home_portfolioimage5_2qQgm9G.jpg',
      summary: 'High-speed computer vision models built specifically for tyre manufacturing, sidewall OCR, defect classification, and tread depth intelligence.',
      highlights: ['Curved Sidewall OCR', 'Real-Time Conveyor Vision', 'Laser/Depth Tread Analytics'],
      products: [
        {
          slug: 'tyre-ocr',
          title: 'OCR Models for Tyres',
          badge: 'Computer Vision',
          icon: 'scan-text',
          image: 'assets/portfolio/home_portfolioimage5_2qQgm9G.jpg',
          tagline: 'High-accuracy embossed & low-contrast rubber sidewall character recognition for automated tyre traceability.',
          overview: 'Reading black-on-black embossed DOT codes, mold numbers, size markings, and batch IDs on moving tyres is one of vision AI’s toughest challenges. Radome’s Tyre OCR models combine specialized lighting normalization with curved-text deep learning to achieve production-grade accuracy.',
          metrics: [
            { label: 'Read Accuracy', value: '99.1%' },
            { label: 'Line Speed', value: 'Up to 1.5 m/s' },
            { label: 'Polar Unwrap', value: 'Real-Time' }
          ],
          capabilities: [
            'Reads embossed DOT codes, TIN serials, size strings, and load/speed ratings on black rubber',
            'Automatic polar-to-cartesian unwrapping for 360° rotating or conveyor-mounted tyres',
            'Robust against rubber flash, chalk marks, mold wear, and variable plant lighting',
            'Direct barcode/MES reconciliation to prevent mis-labeling and dispatch errors'
          ],
          architecture: [
            'Polar Unwrap & Contrast Enhancement Pipeline',
            'Curved Sidewall Detection & Transformer OCR',
            'MES Traceability & Gate Sorting Integration'
          ]
        },
        {
          slug: 'tyre-defect',
          title: 'Tyre Defect Classification Models',
          badge: 'Quality Assurance',
          icon: 'eye',
          image: 'assets/portfolio/mediaGalary1_o8aEAKb.jpg',
          tagline: 'Automated multi-class visual & X-ray inspection detecting sidewall, bead, tread, and ply anomalies.',
          overview: 'Tyre Defect Classification Models automate final-finish and curing inspection, identifying subtle structural and surface defects—blisters, cracks, foreign material, belt separation, and bead deformities—at full line speed without inspector fatigue.',
          metrics: [
            { label: 'Escape Rate', value: '<0.1%' },
            { label: 'Defect Classes', value: '25+ Types' },
            { label: 'Cycle Time', value: '<1.2 sec/tyre' }
          ],
          capabilities: [
            'Simultaneous inspection of tread, shoulder, inner liner, bead, and upper/lower sidewalls',
            'Fine-grained classification distinguishing cosmetic marks from critical structural defects',
            'Support for RGB optical arrays, structured light, and industrial X-ray imagery',
            'Root-cause trend dashboards linking defects back to specific curing presses or molds'
          ],
          architecture: [
            'Multi-Camera / X-Ray Acquisition Sync',
            'Deep Segmentation & Multi-Class Classifier',
            'Automated Diverter & Press Analytics'
          ]
        },
        {
          slug: 'tyre-rtd',
          title: 'RTD Models for Tyres',
          badge: 'Tread Intelligence',
          icon: 'ruler',
          image: 'assets/portfolio/mediaGalary2_KZM1yIW.jpg',
          tagline: 'AI-powered Remaining Tread Depth (RTD) measurement, uneven wear profiling, and fleet replacement forecasting.',
          overview: 'Radome’s RTD Models for Tyres deliver millimeter-accurate Remaining Tread Depth estimation from drive-over laser/optical scanners and mobile imaging—helping commercial fleets, service bays, and tyre OEMs spot alignment issues and schedule timely replacements.',
          metrics: [
            { label: 'Depth Precision', value: '±0.2 mm' },
            { label: 'Scan Duration', value: 'Drive-Over Live' },
            { label: 'Wear Diagnostics', value: '4-Zone Profile' }
          ],
          capabilities: [
            'Multi-groove tread depth calculation across inner, center, and outer shoulder ribs',
            'Automated detection of camber, toe, under-inflation, and cupping wear signatures',
            'Predictive km-to-replacement estimation for commercial truck & bus fleets',
            'Instant customer-ready vehicle health report generation for service centers'
          ],
          architecture: [
            '3D Point-Cloud / Optical Depth Extractor',
            'Groove Segmentation & Wear Pattern Classifier',
            'Fleet Tyre Lifecycle & Alignment API'
          ]
        }
      ]
    },
    {
      id: 'retail-analytics',
      code: '04',
      title: 'Retail & Business Analytics',
      shortTitle: 'Retail & Business Analytics',
      url: 'solutions/retail-analytics.html',
      icon: 'bar-chart-3',
      heroImage: 'assets/portfolio/mediaGalary3_nSDO0ym.jpg',
      summary: 'Demand forecasting, competitive barcode intelligence, and multi-store retail performance analytics built for high-velocity enterprises.',
      highlights: ['Multi-Echelon Demand AI', 'Automated Competitive Pricing', 'Store-Level Margin Analytics'],
      products: [
        {
          slug: 'logismart',
          title: 'Logismart – Demand & Sales Forecasting',
          badge: 'Supply Chain AI',
          icon: 'trending-up',
          image: 'assets/portfolio/mediaGalary3_nSDO0ym.jpg',
          tagline: 'SKU-store-day demand forecasting, automated replenishment, and working-capital optimization.',
          overview: 'Logismart empowers retail chains, distributors, and FMCG brands with hyper-granular demand and sales forecasting. By modeling seasonality, promotions, local events, weather, and price elasticity, Logismart prevents stockouts on fast movers while eliminating dead-stock build-up.',
          metrics: [
            { label: 'Forecast Accuracy', value: '93.5%' },
            { label: 'Stockout Reduction', value: '-41%' },
            { label: 'Inventory Turns', value: '+24%' }
          ],
          capabilities: [
            'SKU × Store × Day demand forecasting incorporating promotions, holidays, and cannibalization',
            'Automated reorder point (ROP) and inter-store stock transfer recommendations',
            'Markdown and promotional lift simulation prior to campaign launch',
            'Seamless connectors for SAP, Tally, Zoho, Shopify, and custom POS databases'
          ],
          architecture: [
            'POS & Inventory Data Harmonizer',
            'Hierarchical Time-Series & Gradient-Boosted AI',
            'Replenishment & Planner Action Console'
          ]
        },
        {
          slug: 'retail-ccm',
          title: 'Retail Barcode Web Scraping – CCM',
          badge: 'Market Intelligence',
          icon: 'barcode',
          image: 'assets/portfolio/mediaGalary4_1H5RdZD.jpg',
          tagline: 'Automated EAN/UPC barcode matching, competitor price tracking, and catalog competitive monitoring (CCM).',
          overview: 'Retail Barcode Web Scraping – CCM continuously matches your product catalog by EAN/UPC/GTIN barcode across leading e-commerce marketplaces and regional retailers—giving category managers real-time price parity, assortment gap, and promo visibility.',
          metrics: [
            { label: 'SKU Match Precision', value: '98.4%' },
            { label: 'Price Refresh', value: 'Hourly / Daily' },
            { label: 'Catalog Scale', value: '500K+ SKUs' }
          ],
          capabilities: [
            'Exact EAN/UPC/GTIN and fuzzy NLP product matching across marketplaces and quick-commerce',
            'Live competitor pricing, discount, out-of-stock, and Buy-Box monitoring alerts',
            'Dynamic margin-safe repricing rules for category and pricing teams',
            'Historical price-elasticity and assortment whitespace benchmarking'
          ],
          architecture: [
            'Distributed Catalog & Barcode Normalizer',
            'Entity-Resolution & NLP Attribute Matcher',
            'Pricing Intelligence & Margin Guardrail Portal'
          ]
        },
        {
          slug: 'ss-mobiles',
          title: 'SS Mobiles – Mobile Store Analytics',
          badge: 'Enterprise Case Study',
          icon: 'smartphone',
          image: 'assets/portfolio/mediaGalary5_6PqrrdB.jpg',
          tagline: 'End-to-end multi-branch smartphone retail analytics covering IMEI ageing, staff conversion, and scheme margins.',
          overview: 'Purpose-built for multi-location mobile retail chains like SS Mobiles, this analytics platform unifies POS billing, IMEI-level inventory ageing, brand trade schemes, and store-team performance into a single executive command dashboard.',
          metrics: [
            { label: 'Ageing Stock Drop', value: '-32%' },
            { label: 'Scheme Recovery', value: '+15%' },
            { label: 'Branch Visibility', value: 'Real-Time' }
          ],
          capabilities: [
            'IMEI-level inventory ageing alerts to liquidate slow-moving handsets before price drops',
            'Brand target, sell-out, and cash-back scheme reconciliation across all outlets',
            'Accessory attach-rate and sales-executive conversion leaderboards',
            'Branch-wise P&L, footfall-to-bill ratio, and regional demand heatmaps'
          ],
          architecture: [
            'Multi-Branch POS & IMEI Sync Layer',
            'Scheme & Margin Reconciliation Engine',
            'Store Manager & CXO Mobile Analytics'
          ]
        }
      ]
    },
    {
      id: 'digital-platforms',
      code: '05',
      title: 'Digital Platforms & Solutions',
      shortTitle: 'Digital Platforms',
      url: 'solutions/digital-platforms.html',
      icon: 'sparkles',
      heroImage: 'assets/images/Home_into_image_g6czVqe.jpg',
      summary: 'Scalable commerce ecosystems and enterprise Generative AI platforms engineered for speed, automation, and user delight.',
      highlights: ['Omnichannel Commerce Core', 'Enterprise Agentic & RAG AI', 'Cloud-Native Microservices'],
      products: [
        {
          slug: 'duostore',
          title: 'Duostore',
          badge: 'Commerce Platform',
          icon: 'shopping-bag',
          image: 'assets/portfolio/home_portfolioimage1_FkjMu4A.jpg',
          tagline: 'Dual-channel B2B & B2C digital commerce platform uniting storefront agility with real-time store inventory.',
          overview: 'Duostore is Radome’s unified digital commerce platform engineered for retailers and distributors running both online storefronts and physical outlets. It synchronizes catalogs, pricing tiers, hyperlocal delivery, and omnichannel orders in real time.',
          metrics: [
            { label: 'Order Sync', value: 'Real-Time' },
            { label: 'Channels', value: 'B2B + B2C' },
            { label: 'Checkout Speed', value: '<1.5s' }
          ],
          capabilities: [
            'Unified B2C storefront and B2B dealer ordering portal powered by one central inventory',
            'Hyperlocal store-routing, click-and-collect, and multi-warehouse fulfillment logic',
            'Automated GST invoicing, loyalty wallets, and payment gateway orchestration',
            'AI-driven product recommendations and smart cart recovery workflows'
          ],
          architecture: [
            'Headless Storefront & Dealer Portal',
            'Unified Inventory & Order Orchestration Engine',
            'ERP / POS & Logistics Webhook Hub'
          ]
        },
        {
          slug: 'elivate-ai',
          title: 'Elivate AI',
          badge: 'Generative AI Platform',
          icon: 'bot',
          image: 'assets/images/Home_into_image_g6czVqe.jpg',
          tagline: 'Enterprise Generative AI & knowledge intelligence workspace turning organizational data into instant decisions.',
          overview: 'Elivate AI is Radome’s secure enterprise AI platform enabling teams to deploy private LLM assistants, document-grounded RAG search, and workflow automation across engineering, operations, sales, and customer support—with full data privacy and governance.',
          metrics: [
            { label: 'Knowledge Retrieval', value: '<800 ms' },
            { label: 'Deployment', value: 'Private / Hybrid' },
            { label: 'Data Privacy', value: 'Zero Retention' }
          ],
          capabilities: [
            'Private Retrieval-Augmented Generation (RAG) across technical manuals, PDFs, SOPs, and databases',
            'Role-based access controls, citation verification, and hallucination guardrails',
            'No-code workflow agents connecting email, ERP, CRM, and ticketing tools',
            'Model-agnostic routing across open-weights on-prem LLMs and enterprise cloud models'
          ],
          architecture: [
            'Document Chunking & Hybrid Vector Index',
            'Guardrailed LLM Orchestrator & Tool Router',
            'Enterprise Workspace & Audit Telemetry'
          ]
        }
      ]
    }
  ]
};
