/* ==========================================================================
   H2O Care Technologies — Central Data Store
   All dynamic content lives here as plain JS arrays/objects (local "JSON").
   ========================================================================== */

const IMG = {
  hero: "https://images.unsplash.com/photo-1523362628745-0c100150b504?q=80&w=1200&auto=format&fit=crop",
  tech1: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?q=80&w=800&auto=format&fit=crop",
  tech2: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?q=80&w=800&auto=format&fit=crop",
  install: "https://images.unsplash.com/photo-1585704032915-c3400ca199e7?q=80&w=800&auto=format&fit=crop",
  roUnit: "https://images.unsplash.com/photo-1585771724684-38269d6639fd?q=80&w=800&auto=format&fit=crop",
  filter: "https://images.unsplash.com/photo-1544923246-77307dd654cb?q=80&w=800&auto=format&fit=crop",
  water: "https://images.unsplash.com/photo-1548839140-29a749e1cf4d?q=80&w=800&auto=format&fit=crop",
  commercial: "https://images.unsplash.com/photo-1516937941344-00b4e0337589?q=80&w=800&auto=format&fit=crop",
  industrial: "https://images.unsplash.com/photo-1581091870627-3ff2a2b1bab3?q=80&w=800&auto=format&fit=crop",
  office: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=800&auto=format&fit=crop",
  glass: "https://images.unsplash.com/photo-1548839140-29a749e1cf4d?q=80&w=800&auto=format&fit=crop",
  team1: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&auto=format&fit=crop",
  team2: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?q=80&w=400&auto=format&fit=crop",
  team3: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=400&auto=format&fit=crop",
  person1: "https://images.unsplash.com/photo-1633332755192-727a05c4013d?q=80&w=200&auto=format&fit=crop",
  person2: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=200&auto=format&fit=crop",
  person3: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=200&auto=format&fit=crop",
  person4: "https://images.unsplash.com/photo-1607990281513-2c110a25bd8c?q=80&w=200&auto=format&fit=crop",
  blog1: "https://images.unsplash.com/photo-1548839140-29a749e1cf4d?q=80&w=700&auto=format&fit=crop",
  blog2: "https://images.unsplash.com/photo-1502020872021-e0e2c78b7a58?q=80&w=700&auto=format&fit=crop",
  blog3: "https://images.unsplash.com/photo-1581093588401-fbb62a02f120?q=80&w=700&auto=format&fit=crop",
  blog4: "https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=700&auto=format&fit=crop",
  install2: "https://images.unsplash.com/photo-1607472829322-9c98c60c8de6?q=80&w=800&auto=format&fit=crop",
  tech3: "https://images.unsplash.com/photo-1600880292089-90a7e086ee0c?q=80&w=800&auto=format&fit=crop",
  tech4: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?q=80&w=800&auto=format&fit=crop",
  roUnit2: "https://images.unsplash.com/photo-1563453392212-326f5e854473?q=80&w=800&auto=format&fit=crop",
  filter2: "https://images.unsplash.com/photo-1519669417670-68775a50919e?q=80&w=800&auto=format&fit=crop",
  water2: "https://images.unsplash.com/photo-1559825481-12a05cc00344?q=80&w=800&auto=format&fit=crop",
  water3: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?q=80&w=800&auto=format&fit=crop",
  commercial2: "https://images.unsplash.com/photo-1497215728101-856f4ea42174?q=80&w=800&auto=format&fit=crop",
  industrial2: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?q=80&w=800&auto=format&fit=crop",
  office2: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?q=80&w=800&auto=format&fit=crop",
  pump: "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?q=80&w=800&auto=format&fit=crop",
  tank: "https://images.unsplash.com/photo-1608187807422-5323b9db5df0?q=80&w=800&auto=format&fit=crop",
  team4: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=400&auto=format&fit=crop",
  team5: "https://images.unsplash.com/photo-1552058544-f2b08422138a?q=80&w=400&auto=format&fit=crop",
  person5: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&auto=format&fit=crop",
  person6: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=200&auto=format&fit=crop",
};

/* ---------------- SERVICES ---------------- */
const SERVICES = [
  { id: "s1", cat: "installation", name: "RO Installation", short: "Certified installation for domestic & commercial RO systems.", desc: "Our licensed technicians install your RO purifier with precision plumbing, pressure calibration, and a full safety check — so it runs efficiently from day one.", benefits: ["Zero-leak guaranteed fitting","Pressure & TDS calibration","Wall-mount or under-sink setup","1-year installation warranty"], process: ["Site inspection & water source check","Mounting & plumbing connection","Filter & membrane fitting","TDS testing & pressure tuning","Final demo & handover"], duration: "60–90 minutes", icon: "wrench", img: IMG.install },
  { id: "s2", cat: "repair", name: "RO Repair", short: "Fast diagnosis and repair for all RO brands and models.", desc: "From water leakage to low output pressure, our technicians diagnose the root cause and fix it the same day in most cases — with genuine parts only.", benefits: ["Same-day service in most areas","All-brand compatibility","Genuine spare parts","90-day repair warranty"], process: ["Diagnostic check","Root-cause identification","Part replacement / repair","Quality test run","Service report"], duration: "45–75 minutes", icon: "tool", img: IMG.tech1 },
  { id: "s3", cat: "maintenance", name: "RO Maintenance", short: "Scheduled maintenance to extend the life of your purifier.", desc: "Routine maintenance keeps TDS levels safe and prevents costly breakdowns. We clean, inspect, and tune every component during each visit.", benefits: ["Extends purifier lifespan","Prevents unexpected breakdowns","Improves water taste & clarity","Detailed health report"], process: ["Full unit inspection","Tank & pipe cleaning","Filter condition check","Membrane flush","Performance report"], duration: "40–60 minutes", icon: "shield", img: IMG.tech2 },
  { id: "s4", cat: "filters", name: "Filter Replacement", short: "Timely replacement of pre-filters for cleaner input water.", desc: "Sediment and pre-filters trap dust, rust and particles before they reach your membrane. We replace them on schedule to protect your system.", benefits: ["Protects membrane from damage","Improves flow rate","Keeps water taste fresh","Extends system life"], process: ["Filter housing inspection","Old cartridge removal","New filter fitting","Leak test"], duration: "20–30 minutes", icon: "filter", img: IMG.filter },
  { id: "s5", cat: "filters", name: "Carbon Filter Service", short: "Activated carbon filter cleaning & replacement.", desc: "Carbon filters remove chlorine, odour and organic impurities. Regular service keeps your water odour-free and safe to drink.", benefits: ["Removes chlorine & odour","Improves taste","Protects downstream membrane"], process: ["Housing opening","Carbon block inspection","Replacement","Reassembly & test"], duration: "20–30 minutes", icon: "droplet", img: IMG.water2 },
  { id: "s6", cat: "filters", name: "Sediment Filter Service", short: "First-stage filter cleaning for particle-free water.", desc: "The sediment filter is your system's first line of defence against dust, rust and suspended particles in tap water.", benefits: ["Traps rust & sediment","Protects RO membrane","Simple, affordable upkeep"], process: ["Filter housing check","Cartridge swap","Pressure test"], duration: "15–25 minutes", icon: "layers", img: IMG.filter2 },
  { id: "s7", cat: "membrane", name: "Membrane Replacement", short: "Precision RO membrane replacement for peak purification.", desc: "The RO membrane is the heart of your purifier. We test rejection rate and replace it precisely when performance drops below safe standards.", benefits: ["Restores TDS rejection rate","Improves purification accuracy","Genuine membrane guarantee"], process: ["TDS & rejection test","Old membrane removal","New membrane fitting","Calibration & retest"], duration: "45–60 minutes", icon: "layers", img: IMG.roUnit },
  { id: "s8", cat: "uv", name: "UV Lamp Replacement", short: "UV lamp replacement for complete microbial safety.", desc: "UV lamps lose intensity over time. We replace them to ensure continuous protection against bacteria and viruses in your drinking water.", benefits: ["Restores microbial protection","Extends UV chamber life","Quick, mess-free service"], process: ["Chamber inspection","Old lamp removal","New lamp fitting","UV intensity test"], duration: "20–30 minutes", icon: "zap", img: IMG.tech3 },
  { id: "s9", cat: "uf", name: "UF Service", short: "Ultrafiltration system service for TDS-balanced water.", desc: "Ideal for low-TDS water sources, UF systems need periodic cleaning to maintain flow and hygiene without removing essential minerals.", benefits: ["Retains natural minerals","Maintains flow rate","Low maintenance cost"], process: ["Membrane cleaning","Housing sanitisation","Flow test"], duration: "30–45 minutes", icon: "droplet", img: IMG.water3 },
  { id: "s10", cat: "pump", name: "Pump Repair", short: "Booster pump diagnosis and repair for low-pressure issues.", desc: "A failing booster pump causes slow output and system strain. We repair or rebuild pumps to restore full pressure quickly.", benefits: ["Restores water pressure","Reduces system strain","Quieter operation"], process: ["Pressure diagnostics","Pump disassembly","Part repair/replacement","Reassembly & test"], duration: "40–60 minutes", icon: "wrench", img: IMG.pump },
  { id: "s11", cat: "motor", name: "Motor Replacement", short: "Complete motor replacement for commercial RO systems.", desc: "For heavy-duty commercial units, we replace worn motors with genuine, higher-durability alternatives matched to your system load.", benefits: ["Handles higher water demand","Reduces future breakdowns","1-year motor warranty"], process: ["Load assessment","Old motor removal","New motor fitting","Load test"], duration: "60–90 minutes", icon: "settings", img: IMG.tech4 },
  { id: "s12", cat: "repair", name: "Leak Repair", short: "Rapid leak detection and sealing for RO units and pipework.", desc: "Leaks waste water and can damage cabinetry. We trace the source — fittings, tank or membrane housing — and seal it permanently.", benefits: ["Stops water wastage","Protects cabinetry & flooring","Permanent fix, not a patch"], process: ["Leak source tracing","Fitting/seal replacement","Pressure test","Dry-run verification"], duration: "30–45 minutes", icon: "droplet", img: IMG.tech3 },
  { id: "s13", cat: "softener", name: "Water Softener Service", short: "Softener installation & resin service for hard water areas.", desc: "Hard water damages appliances and skin. Our softener service keeps resin beds effective and regenerated on the right cycle.", benefits: ["Protects appliances & pipework","Softer skin & hair","Longer softener lifespan"], process: ["Hardness testing","Resin bed inspection","Regeneration cycle check","Salt refill"], duration: "45–60 minutes", icon: "shield", img: IMG.water2 },
  { id: "s14", cat: "commercial", name: "Commercial RO", short: "High-capacity RO systems for offices, restaurants & clinics.", desc: "Designed for continuous daily use, our commercial RO installs and services keep high-footfall establishments supplied with safe water.", benefits: ["High daily output capacity","Built for continuous use","AMC support included"], process: ["Load & site survey","Custom system design","Installation & commissioning","Staff training"], duration: "3–5 hours", icon: "building", img: IMG.commercial },
  { id: "s15", cat: "industrial", name: "Industrial RO", short: "Large-scale industrial water purification systems.", desc: "For factories and plants needing high-volume purified water, we design, install and maintain industrial-grade RO plants.", benefits: ["High-volume purification","Custom engineering","Dedicated AMC engineer"], process: ["Feasibility study","Plant design","Installation & piping","Commissioning & handover"], duration: "1–3 days", icon: "building", img: IMG.industrial },
  { id: "s16", cat: "amc", name: "Annual Maintenance Contract", short: "Complete peace of mind with scheduled year-round care.", desc: "Our AMC plans bundle scheduled services, priority support, and discounted parts into one simple annual plan.", benefits: ["4 scheduled services/year","Priority breakdown support","Discounted spare parts","Free water testing"], process: ["Plan selection","System baseline check","Quarterly scheduled visits","Annual performance report"], duration: "Ongoing", icon: "calendar", img: IMG.office2 },
  { id: "s17", cat: "emergency", name: "Emergency Service", short: "Rapid-response repair for urgent breakdowns.", desc: "No water is an emergency. Our rapid-response team prioritises urgent breakdown calls to get your purifier running again fast.", benefits: ["Priority same-day dispatch","Available 7 days a week","Transparent emergency pricing"], process: ["Emergency call logged","Nearest technician dispatched","On-site diagnosis & repair","Verification test"], duration: "Within 2–4 hours", icon: "zap", img: IMG.tech4 },
];

/* ---------------- PRODUCTS ---------------- */
const PRODUCTS = [
  { id: "p1", cat: "domestic", name: "AquaPure Slim 8L RO+UV+UF", price: 10990, oldPrice: 13990, rating: 4.6, reviews: 212, img: IMG.roUnit, desc: "Compact 8-stage purifier with mineral technology, ideal for families up to 5.", specs: { "Capacity": "8L storage", "Purification": "RO+UV+UF+TDS", "Power": "24W", "Warranty": "1 Year" }, features: ["Mineral cartridge","Smart LED indicators","Auto shut-off"] },
  { id: "p2", cat: "domestic", name: "CrystalFlow 10L Alkaline RO", price: 14490, oldPrice: 17990, rating: 4.7, reviews: 168, img: IMG.roUnit, desc: "Alkaline RO purifier that balances pH while removing dissolved impurities.", specs: { "Capacity": "10L storage", "Purification": "RO+UV+Alkaline", "Power": "36W", "Warranty": "1 Year" }, features: ["pH balancing","High-recovery membrane","Digital display"] },
  { id: "p3", cat: "commercial", name: "OfficePro 25L Commercial RO", price: 32990, oldPrice: 38990, rating: 4.8, reviews: 94, img: IMG.commercial2, desc: "Built for offices and clinics with continuous high-volume output.", specs: { "Capacity": "25L/hr output", "Purification": "RO+UV", "Power": "90W", "Warranty": "2 Years" }, features: ["Continuous duty pump","SS304 tank","Low-maintenance design"] },
  { id: "p4", cat: "industrial", name: "IndusMax 500 LPH Plant", price: 189990, oldPrice: 219990, rating: 4.9, reviews: 31, img: IMG.industrial, desc: "Industrial-grade plant for factories requiring 500 litres/hour purified output.", specs: { "Capacity": "500 LPH", "Stages": "6-stage industrial", "Power": "3-Phase", "Warranty": "2 Years" }, features: ["PLC-based control","Auto-flush system","Remote monitoring ready"] },
  { id: "p5", cat: "filters", name: "Sediment Pre-Filter Cartridge", price: 349, oldPrice: 449, rating: 4.5, reviews: 340, img: IMG.filter, desc: "5-micron sediment cartridge compatible with most domestic RO systems.", specs: { "Micron rating": "5 micron", "Life": "4–6 months", "Compatibility": "Universal" }, features: ["Traps rust & dust","Easy DIY swap"] },
  { id: "p6", cat: "filters", name: "Activated Carbon Block Filter", price: 429, oldPrice: 549, rating: 4.6, reviews: 278, img: IMG.filter, desc: "Removes chlorine and organic odours for cleaner-tasting water.", specs: { "Type": "Carbon block", "Life": "6 months", "Compatibility": "Universal" }, features: ["Odour & chlorine removal","Improves taste"] },
  { id: "p7", cat: "pump", name: "SteadyFlow Booster Pump 75 GPD", price: 1299, oldPrice: 1599, rating: 4.4, reviews: 156, img: IMG.pump, desc: "Quiet, reliable booster pump for consistent RO output pressure.", specs: { "Flow rate": "75 GPD", "Voltage": "24V DC", "Noise level": "Low" }, features: ["Low-noise motor","Long service life"] },
  { id: "p8", cat: "membrane", name: "HydroClear RO Membrane 80 GPD", price: 1899, oldPrice: 2399, rating: 4.7, reviews: 203, img: IMG.roUnit, desc: "High-rejection membrane for consistently pure output water.", specs: { "Flow rate": "80 GPD", "Rejection rate": "97–98%", "Life": "12–18 months" }, features: ["High rejection accuracy","Long-lasting core"] },
  { id: "p9", cat: "uv", name: "UV Sterilizer Lamp 11W", price: 649, oldPrice: 799, rating: 4.5, reviews: 132, img: IMG.tech3, desc: "Standard replacement UV lamp for microbial disinfection.", specs: { "Wattage": "11W", "Life": "8,000–10,000 hrs" }, features: ["Kills bacteria & viruses","Easy plug-fit"] },
  { id: "p10", cat: "smps", name: "H2O SMPS Adapter 24V", price: 549, oldPrice: 699, rating: 4.3, reviews: 88, img: IMG.tech4, desc: "Reliable switch-mode power supply for domestic RO systems.", specs: { "Output": "24V DC", "Protection": "Surge protected" }, features: ["Stable voltage output","Compact design"] },
  { id: "p11", cat: "tank", name: "PureStore 12L Storage Tank", price: 1199, oldPrice: 1499, rating: 4.4, reviews: 121, img: IMG.tank, desc: "Food-grade storage tank with corrosion-resistant coating.", specs: { "Capacity": "12L", "Material": "Food-grade plastic" }, features: ["Corrosion resistant","Leak-proof valve"] },
  { id: "p12", cat: "accessories", name: "RO Installation Kit (Universal)", price: 799, oldPrice: 999, rating: 4.5, reviews: 97, img: IMG.filter2, desc: "Complete fittings, tubing and valves for standard RO installation.", specs: { "Includes": "Tubing, valves, connectors" }, features: ["Universal fit","All hardware included"] },
];

/* ---------------- BRANDS (compatibility, not competitor endorsement) ---------------- */
const BRANDS = ["Kent Compatible","Aquaguard Compatible","Livpure Compatible","Pureit Compatible","AO Smith Compatible","Blue Star Compatible","Havells Compatible","Eureka Forbes Compatible"];

/* ---------------- GALLERY ---------------- */
const GALLERY = [
  { id: "g1", cat: "installation", img: IMG.install, caption: "Domestic RO installation, Cuddalore" },
  { id: "g2", cat: "repair", img: IMG.tech1, caption: "On-site repair visit" },
  { id: "g3", cat: "industrial", img: IMG.industrial, caption: "500 LPH industrial plant commissioning" },
  { id: "g4", cat: "commercial", img: IMG.commercial, caption: "Office RO setup, Chennai" },
  { id: "g5", cat: "customer", img: IMG.person1, caption: "Happy customer, Trichy" },
  { id: "g6", cat: "before", img: IMG.filter2, caption: "Before: clogged sediment filter" },
  { id: "g7", cat: "after", img: IMG.water2, caption: "After: clear filtered output" },
  { id: "g8", cat: "installation", img: IMG.roUnit, caption: "Wall-mounted RO unit fitting" },
  { id: "g9", cat: "repair", img: IMG.tech3, caption: "Membrane replacement in progress" },
  { id: "g10", cat: "industrial", img: IMG.office2, caption: "Industrial water testing lab" },
  { id: "g11", cat: "commercial", img: IMG.commercial2, caption: "Restaurant RO commissioning" },
  { id: "g12", cat: "customer", img: IMG.person5, caption: "Customer feedback session" },
];

/* ---------------- TESTIMONIALS / REVIEWS ---------------- */
const TESTIMONIALS = [
  { id: "t1", name: "Karthik Raman", city: "Trichy", rating: 5, text: "Technician arrived on time and explained everything clearly. My RO now tastes like bottled water. Excellent AMC support too.", img: IMG.person1 },
  { id: "t2", name: "Priya Suresh", city: "Cuddalore", rating: 5, text: "Booked an emergency repair on a Sunday and they still came within 3 hours. Genuinely reliable service.", img: IMG.person2 },
  { id: "t3", name: "Mohammed Aslam", city: "Dindigul", rating: 4, text: "Renewed my AMC this year again. Fair pricing and the team never tries to upsell things I don't need.", img: IMG.person3 },
  { id: "t4", name: "Deepa Narayanan", city: "Salem", rating: 5, text: "Installed a commercial unit for our clinic. Professional team, clean work, and the water testing report was very thorough.", img: IMG.person4 },
  { id: "t5", name: "Vignesh Kumar", city: "Villupuram", rating: 5, text: "Membrane replacement was quick and the TDS reading improved instantly. Highly recommend their maintenance plans.", img: IMG.person1 },
  { id: "t6", name: "Anitha Raj", city: "Perambalur", rating: 4, text: "Good service overall, slightly delayed by 30 minutes but they called ahead to inform me. Water quality is excellent now.", img: IMG.person5 },
];

/* ---------------- FAQ (50+) ---------------- */
const FAQS = [
  { cat: "general", q: "What areas do you provide RO service in?", a: "We currently serve Cuddalore, Trichy, Dindigul, Salem, Villupuram, Perambalur and surrounding districts, with plans to expand our service network further." },
  { cat: "general", q: "How quickly can a technician reach my home?", a: "For standard bookings, our technicians typically arrive within 24 hours. Emergency service requests are prioritised and usually attended within 2–4 hours." },
  { cat: "general", q: "Do you service all RO brands?", a: "Yes, our technicians are trained to service all major RO brands including Kent, Aquaguard, Livpure, Pureit, AO Smith and more." },
  { cat: "general", q: "Are your technicians certified?", a: "All our technicians undergo in-house certification training and refresher courses every six months to stay updated on the latest RO technologies." },
  { cat: "general", q: "What are your working hours?", a: "We operate 7 days a week from 8:00 AM to 9:00 PM, with emergency support available beyond regular hours in most locations." },
  { cat: "general", q: "Do you offer free water testing?", a: "Yes, we offer complimentary TDS and basic water quality testing with every installation and on request during any service visit." },
  { cat: "general", q: "How do I know which RO system suits my home?", a: "Our technician assesses your water source's TDS level and hardness during a free consultation to recommend the most suitable system." },
  { cat: "general", q: "Is advance payment required for booking?", a: "No advance payment is required for standard service bookings. Payment is collected after the service is completed to your satisfaction." },
  { cat: "installation", q: "How long does a standard RO installation take?", a: "A typical domestic RO installation takes 60–90 minutes, including plumbing connection, calibration, and a final demo." },
  { cat: "installation", q: "Can you install RO systems in rented apartments?", a: "Yes, we offer wall-mounted, drill-free installation options suitable for rented apartments where wall damage needs to be avoided." },
  { cat: "installation", q: "Do you provide the RO unit or only installation service?", a: "We offer both — you can purchase a unit from our Products page, or bring your own unit for us to install." },
  { cat: "installation", q: "What is included in the installation warranty?", a: "Our installation warranty covers workmanship defects like leaks or fitting issues for 12 months from the date of installation." },
  { cat: "installation", q: "Do I need to arrange plumbing materials myself?", a: "No, our technicians carry standard fittings and tubing. Any additional custom plumbing material cost will be informed beforehand." },
  { cat: "installation", q: "Can you install a system for well or borewell water?", a: "Yes, we design systems specifically suited for borewell water which often has higher TDS and hardness levels." },
  { cat: "repair", q: "What are common signs my RO needs repair?", a: "Slow water flow, unusual noise, water leakage, bad taste, or a blinking error light are common signs that indicate your RO needs professional attention." },
  { cat: "repair", q: "Do you offer same-day repair service?", a: "Yes, same-day repair is available in most serviceable areas, subject to technician availability at the time of booking." },
  { cat: "repair", q: "What warranty do you offer on repairs?", a: "All repair work comes with a 90-day service warranty covering the specific issue that was fixed." },
  { cat: "repair", q: "Do you use genuine spare parts?", a: "Yes, we exclusively use genuine or OEM-equivalent spare parts sourced through verified suppliers." },
  { cat: "repair", q: "My RO is leaking water — is this an emergency?", a: "Yes, leaks should be treated urgently to avoid property damage. Please use our Emergency Service option for fastest response." },
  { cat: "repair", q: "Can you repair very old RO models (5+ years)?", a: "In most cases yes, though very old models may have obsolete parts. Our technician will inform you of alternatives if a part is unavailable." },
  { cat: "maintenance", q: "How often should I service my RO purifier?", a: "We recommend maintenance every 3–4 months for optimal performance, or as advised based on your local water quality." },
  { cat: "maintenance", q: "What does a maintenance visit include?", a: "A full maintenance visit includes tank cleaning, filter inspection, membrane flush, pressure check, and a written performance report." },
  { cat: "maintenance", q: "Can poor maintenance damage my RO system?", a: "Yes, skipping maintenance can lead to clogged filters, reduced membrane life, and higher long-term repair costs." },
  { cat: "maintenance", q: "Do you send maintenance reminders?", a: "Yes, AMC customers receive automatic reminders via SMS/call before their scheduled maintenance visit is due." },
  { cat: "filters", q: "How often should filters be replaced?", a: "Sediment and carbon pre-filters typically need replacement every 4–6 months depending on input water quality and usage." },
  { cat: "filters", q: "What happens if I don't replace filters on time?", a: "Clogged filters reduce water flow and can allow unfiltered impurities to pass through, straining your RO membrane." },
  { cat: "filters", q: "Can I replace filters myself?", a: "While some filters are DIY-friendly, we recommend professional replacement to ensure correct fitting and avoid voiding warranties." },
  { cat: "filters", q: "Do you stock filters for all brands?", a: "We stock filters for all major brands. If a specific part isn't in stock, we typically arrange it within 2–3 business days." },
  { cat: "membrane", q: "How long does an RO membrane last?", a: "A typical RO membrane lasts 12–24 months depending on input water TDS levels and usage frequency." },
  { cat: "membrane", q: "How do I know if my membrane needs replacing?", a: "A noticeable drop in TDS rejection rate or output water tasting different than usual are key signs your membrane needs checking." },
  { cat: "membrane", q: "Is membrane replacement expensive?", a: "Costs vary by model, but our AMC plans include discounted membrane replacement, making it significantly more affordable." },
  { cat: "uv", q: "How often should the UV lamp be replaced?", a: "UV lamps are typically rated for 8,000–10,000 hours and should be replaced annually for consistent microbial protection." },
  { cat: "uv", q: "Is UV purification necessary if I already have RO?", a: "Yes, UV adds an extra layer of protection against bacteria and viruses that may not be fully addressed by the membrane alone." },
  { cat: "uf", q: "What is the difference between RO and UF?", a: "RO removes dissolved solids using pressure through a fine membrane, while UF uses a hollow-fibre membrane and retains natural minerals — better suited for low-TDS water." },
  { cat: "uf", q: "When should I choose a UF system over RO?", a: "If your water source has TDS below 200 ppm, a UF system is often recommended to retain essential minerals." },
  { cat: "pump", q: "Why does my RO pump make a loud noise?", a: "Loud pump noise often indicates air in the line, worn bearings, or low input pressure — our technician can diagnose this on-site." },
  { cat: "pump", q: "Can a faulty pump reduce water pressure?", a: "Yes, a failing booster pump is one of the most common causes of reduced output pressure in RO systems." },
  { cat: "softener", q: "Do I need a water softener along with RO?", a: "If your area has hard water (high calcium/magnesium), a softener before your RO extends membrane life and protects appliances." },
  { cat: "softener", q: "How often does a softener need salt refills?", a: "Typically every 4–8 weeks depending on water hardness and household usage, though this varies by softener capacity." },
  { cat: "commercial", q: "Do you install RO systems for restaurants and offices?", a: "Yes, we specialise in commercial RO installations for offices, clinics, restaurants and small businesses with continuous demand." },
  { cat: "commercial", q: "What is the typical output capacity for a commercial unit?", a: "Commercial units typically range from 25 to 100 litres per hour depending on your establishment's daily water demand." },
  { cat: "industrial", q: "Can you design a custom industrial RO plant?", a: "Yes, our engineering team conducts a feasibility study and designs a custom industrial plant matched to your factory's requirements." },
  { cat: "industrial", q: "How long does industrial plant installation take?", a: "Depending on scale, industrial installations typically take 1–3 days including piping, commissioning and staff training." },
  { cat: "amc", q: "What is included in your AMC plans?", a: "Our AMC includes 4 scheduled maintenance visits per year, priority breakdown support, discounted spare parts, and free annual water testing." },
  { cat: "amc", q: "Can I upgrade my AMC plan mid-term?", a: "Yes, you can upgrade to a higher AMC tier at any time; the difference in cost is prorated for the remaining contract period." },
  { cat: "amc", q: "What happens if I miss a scheduled AMC visit?", a: "Our team will contact you to reschedule at your convenience within the same billing cycle at no extra cost." },
  { cat: "amc", q: "Is AMC transferable if I move house?", a: "Yes, AMC plans can be transferred to your new address within our service area at no additional charge." },
  { cat: "emergency", q: "What counts as an emergency service request?", a: "Complete water stoppage, major leaks, or electrical faults in your RO system qualify as emergency requests for priority dispatch." },
  { cat: "emergency", q: "Is emergency service available on weekends?", a: "Yes, our emergency service operates 7 days a week including public holidays in most serviceable locations." },
  { cat: "emergency", q: "Does emergency service cost extra?", a: "A modest emergency dispatch fee may apply outside standard hours; this is always communicated transparently before the visit." },
  { cat: "booking", q: "How do I book a service online?", a: "Simply use our Book Service page, select the service type, choose a convenient date and time, and submit your details." },
  { cat: "booking", q: "Can I reschedule my booking?", a: "Yes, you can reschedule by contacting our support team at least 4 hours before your scheduled appointment time." },
  { cat: "booking", q: "Will I get a confirmation after booking?", a: "Yes, you'll receive an on-screen confirmation immediately, and our team will call to confirm the appointment details." },
];

/* ---------------- BLOG ---------------- */
const BLOGS = [
  { id: "b1", title: "5 Signs Your RO Purifier Needs Immediate Service", excerpt: "Learn to spot the early warning signs of RO breakdown before they become costly repairs.", date: "12 Jun 2026", author: "H2O Care Team", cat: "Maintenance Tips", img: IMG.blog1 },
  { id: "b2", title: "RO vs UV vs UF: Which Purification Technology Is Right For You?", excerpt: "A clear breakdown of the three core purification technologies and how to choose based on your water source.", date: "28 May 2026", author: "H2O Care Team", cat: "Buying Guide", img: IMG.blog2 },
  { id: "b3", title: "Why Annual Maintenance Contracts Save You Money Long-Term", excerpt: "We break down the real cost comparison between pay-per-visit repairs and a structured AMC plan.", date: "14 May 2026", author: "H2O Care Team", cat: "AMC", img: IMG.blog3 },
  { id: "b4", title: "Understanding TDS Levels: What's Actually Safe To Drink?", excerpt: "TDS numbers can be confusing. Here's what the ranges actually mean for your health and taste.", date: "30 Apr 2026", author: "H2O Care Team", cat: "Water Quality", img: IMG.water3 },
  { id: "b5", title: "Hard Water Damage: How a Softener Protects Your Appliances", excerpt: "Hard water silently damages geysers, washing machines and pipework. Here's how softening helps.", date: "18 Apr 2026", author: "H2O Care Team", cat: "Water Quality", img: IMG.tech4 },
  { id: "b6", title: "Commercial RO Systems: A Buyer's Guide for Small Businesses", excerpt: "Choosing the right capacity and system type for offices, clinics and restaurants.", date: "2 Apr 2026", author: "H2O Care Team", cat: "Commercial", img: IMG.commercial2 },
];

/* ---------------- OFFERS ---------------- */
const OFFERS = [
  { code: "H2OFIRST200", text: "Get ₹200 off on your first service booking", validity: "Valid till stocks last" },
];

/* ---------------- CAREERS ---------------- */
const JOBS = [
  { id: "j1", title: "RO Service Technician", type: "Full-time", location: "Cuddalore", tags: ["Field Service", "Entry-level welcome"] },
  { id: "j2", title: "Senior Installation Engineer", type: "Full-time", location: "Trichy", tags: ["3+ yrs experience", "Commercial RO"] },
  { id: "j3", title: "Customer Support Executive", type: "Full-time", location: "Cuddalore (Office)", tags: ["Tamil & English", "Freshers welcome"] },
  { id: "j4", title: "Industrial Systems Engineer", type: "Full-time", location: "Chennai", tags: ["B.E./Diploma", "5+ yrs experience"] },
];

/* ---------------- FAKE LIVE BOOKING FEED ---------------- */
const LIVE_FEED = [
  { city: "Trichy", action: "booked RO Installation" },
  { city: "Dindigul", action: "renewed AMC" },
  { city: "Cuddalore", action: "booked Emergency Repair" },
  { city: "Salem", action: "booked Filter Replacement" },
  { city: "Villupuram", action: "booked Free Water Testing" },
  { city: "Perambalur", action: "booked Commercial RO Service" },
  { city: "Chennai", action: "booked Membrane Replacement" },
  { city: "Karur", action: "renewed AMC" },
];

/* ---------------- COMPANY / CONTACT ---------------- */
const COMPANY = {
  name: "H2O Care Technologies",
  tagline: "Engineering Pure Water, Every Drop",
  phone: "+91 98765 43210",
  phoneRaw: "919876543210",
  email: "care@h2ocaretech.in",
  address: "No. 24, Anna Salai, Trichy Main Road, Cuddalore, Tamil Nadu – 607001",
  hours: "Mon–Sun: 8:00 AM – 9:00 PM",
  mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d31266.samplemapquery!2d79.7714!3d11.7480!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTHCsDQ0JzUyLjgiTiA3OcKwNDYnMzcuMCJF!5e0!3m2!1sen!2sin",
};
