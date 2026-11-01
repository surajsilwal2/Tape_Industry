// DUMMY content for the Products & Factory page. Confirm every number with
// the plant before publishing.
export const plantStats = [
  "Plant status: Online",
  "Hetauda Industrial District",
  "ISO 9001:2015 registered",
];

export const facility = {
  intro: "A 45,000 sq ft plant in Hetauda with coating, slitting, printing and a testing lab under one roof.",
  tiles: [
    { icon: "layers", label: "Coating line width", value: "1,350 mm", text: "Dual-zone curing tunnel with infrared heat profiling across the full web.", foot: "Accuracy ± 0.5 µm" },
    { icon: "thermo", label: "Curing rooms", value: "23 °C ± 1.5", text: "72-hour seasoning rooms so the adhesive cross-links before converting.", foot: "Humidity 50% RH" },
    { icon: "warehouse", label: "Raw material stock", value: "220 MT", text: "Buffer stock of BOPP film rolls and water-based acrylic.", foot: "Steady supply" },
    { icon: "leaf", label: "Water-based adhesive", value: "Zero VOC", text: "Solvent-free systems and recycled process water.", foot: "Zero liquid discharge" },
  ],
};

export const machines = [
  { unit: "Unit 01", name: "High-speed BOPP coater", badge: "220 m/min", text: "Auto-tension control, reverse-gravure application and inline thickness monitoring to keep coat weight even.", image: "/images/sample-factory.jpg", metrics: [["Tension", "5–45 kgf"], ["Web width", "1,350 mm"], ["Thickness check", "Laser inline"]] },
  { unit: "Unit 02", name: "Turret slitter-rewinder", badge: "Taiwan-made", text: "Four-shaft auto-exchange turret slitting widths down to 12 mm with 0.1 mm edge accuracy.", image: "/images/sample-factory.jpg", metrics: [["Exchange", "< 18 sec"], ["Slit widths", "12–300 mm"], ["Max roll", "350 mm"]] },
  { unit: "Unit 03", name: "Flexographic printing press", badge: "Up to 4 colours", text: "Corona-treated printing for branded and security tapes, linked to burr-free core cutters.", image: "/images/sample-engineer.jpg", metrics: [["Resolution", "150 LPI"], ["Corona", "42+ dyne"], ["Cores", "1\" and 3\""]] },
  { unit: "Unit 04", name: "Adhesion & tensile test bench", badge: "ASTM D3330", text: "Tensile tester, 180° peel station, rolling-ball tack and heated shear racks for lot sign-off.", image: "/images/sample-engineer.jpg", metrics: [["Load cell", "0.01 N"], ["Shear", "1 kg bench"], ["Calibration", "Quarterly"]] },
];

export const workers = [
  { name: "Worker Name", role: "Lead Slitting Operator", note: "Keeps web tracking and blade settings steady to prevent edge fraying.", years: "9 years", image: "/images/sample-engineer.jpg" },
  { name: "Worker Name", role: "Polymer QC Specialist", note: "Runs solids, viscosity and 180° peel tests on every formulation.", years: "6 years", image: "/images/sample-engineer.jpg" },
  { name: "Worker Name", role: "Packaging Supervisor", note: "Manages shrink-wrapping and moisture-proof packing for transit.", years: "8 years", image: "/images/sample-team.jpg" },
  { name: "Worker Name", role: "Electromechanical Lead", note: "Maintains servo alignment and coating drum balance.", years: "11 years", image: "/images/sample-factory.jpg" },
];

export const categories = ["Packaging BOPP", "Custom print", "Crepe masking", "Cloth duct", "Foam & tissue"];

export const products = [
  { series: "Series 100", name: "BOPP packaging tape", range: "40–65 µm", text: "Clear and brown tape with high-tack acrylic adhesive for heavy carton sealing.", image: "/images/product-bopp-placeholder.png", specs: [["Widths", "24, 36, 48, 72 mm"], ["Peel adhesion", "≥ 6.5 N / 25 mm"], ["Tensile", "≥ 90 N / 25 mm"]], uses: ["Cartons", "Cold storage", "Auto sealers"] },
  { series: "Series 200", name: "Custom logo & security tape", range: "45–55 µm", text: "Flexo printed with smudge-proof inks for brand exposure and tamper evidence.", image: "/images/product-printed-placeholder.png", specs: [["Colours", "1–4 (Pantone matched)"], ["Print repeat", "150–380 mm"], ["Base colours", "White, clear, tan"]], uses: ["Logistics", "Pharma", "E-commerce"] },
  { series: "Series 300", name: "Crepe masking tape", range: "120–150 µm", text: "Saturated crepe paper with rubber adhesive. Peels clean with no residue.", image: "/images/product-masking-placeholder.png", specs: [["Heat resistance", "80–120 °C"], ["Elongation", "9–12%"], ["Widths", "18–48 mm"]], uses: ["Auto painting", "Soldering", "Wood finishing"] },
  { series: "Series 400", name: "Waterproof cloth & duct tape", range: "180–230 µm", text: "Polyethylene-coated cloth with strong adhesive. Waterproof and tears by hand.", image: "/images/product-duct-placeholder.png", specs: [["Mesh", "35–70"], ["Peel to steel", "≥ 14 N / 25 mm"], ["Colours", "Silver, black, red, yellow"]], uses: ["HVAC ducts", "Bundling", "Floor marking"] },
  { series: "Series 500", name: "Double-sided foam & tissue tape", range: "Tissue 80 µm · Foam 1–3 mm", text: "Acrylic on closed-cell foam or thin tissue for flat bonding and vibration damping.", image: "/images/product-double-sided-placeholder.png", specs: [["Carriers", "PE foam / non-woven"], ["Liner", "Glassine / PE film"], ["Shear", "> 72 h (1 kg)"]], uses: ["Signage", "Leatherwork", "Auto trim"] },
];

export const qcSteps = [
  { title: "Raw film inspection", text: "Incoming BOPP reels are checked for surface energy, thickness and haze.", gate: "Dyne ≥ 40 · Gauge ±3%" },
  { title: "Adhesive formulation QC", text: "Emulsion samples are tested for viscosity, solids and pH.", gate: "Solids 55% ± 1%" },
  { title: "Peel & tack testing", text: "180° peel on steel plates (ASTM D3330) and rolling-ball tack.", gate: "Peel ≥ 6.5 N / 25 mm" },
  { title: "Ageing & heat test", text: "Samples spend time in a 60 °C, 80% RH chamber to confirm tack lasts.", gate: "No oozing · 12-month shelf life" },
];
