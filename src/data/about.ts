// DUMMY content for the About page. Names, photos and numbers are placeholders.
export const story = {
  heading: "Built to protect commerce, one roll at a time",
  paragraphs: [
    "In 2008, businesses across Nepal relied on imported tapes that often split during rough mountain transit. Hetauda Tapes & Adhesives was set up in the Hetauda Industrial District to make strong, locally produced tapes for Nepal’s humidity, heat and roads.",
    "We started with a small team of twelve and two manual slitting machines. Today we run coating, slitting, printing and testing under one roof. Many of our first operators are now plant supervisors training the next generation.",
  ],
  phases: [
    { phase: "Phase I", label: "Manual slitting", year: "2008" },
    { phase: "Phase II", label: "Automated coating", year: "2015" },
    { phase: "Phase III", label: "National supply network", year: "Today" },
  ],
};

export const values = [
  { icon: "shield", title: "Safety first", text: "Daily equipment checks and emergency cut-offs on every machine." },
  { icon: "flask", title: "Honest formulation", text: "No dilution of adhesive. Every batch is tested for consistent grip." },
  { icon: "grad", title: "Skills for everyone", text: "Floor staff take part in paid technical training and certification." },
  { icon: "users", title: "Like family", text: "Health support, yearly trips and scholarships for employees’ children." },
] as const;

export const ceo = {
  name: "CEO Name", title: "Founder & Chief Executive Officer", // DUMMY
  credential: "M.Sc. Chemical Engineering · 20+ years in manufacturing",
  quote: "A factory earns trust on the plant floor. When a customer packs their goods with our tape, they trust it with their business.",
  bio: "Placeholder biography. Add two or three sentences about the founder’s background and role in the company.",
  image: "/images/portrait-placeholder.png",
};

export const managers = [
  { name: "Manager Name", title: "General Plant Operations Manager", note: "Oversees slitting lines, maintenance and dispatch.", tenure: "12 years at the company", image: "/images/portrait-placeholder.png" },
  { name: "Manager Name", title: "Head of QC & Adhesive Formulation", note: "Leads the lab: peel, shear and formulation checks.", tenure: "ISO 9001 compliance lead", image: "/images/portrait-placeholder.png" },
  { name: "Manager Name", title: "Senior Production Supervisor", note: "Runs the three-shift cycle and dispatch readiness.", tenure: "9 years on the shop floor", image: "/images/portrait-placeholder.png" },
];

export const crews = [
  { name: "Slitting crew", count: 28, text: "Precise cuts from 12 mm to 72 mm with steady roll tension." },
  { name: "Adhesive & mixing unit", count: 16, text: "Viscosity testing and water-based adhesive batching." },
  { name: "Maintenance technicians", count: 12, text: "Pneumatics, hydraulics and preventive roller servicing." },
  { name: "Packing & dispatch", count: 34, text: "Shrink-wrapping, palletising, barcoding and truck loading." },
];

export const tours = [
  { tag: "Yearly retreat", title: "Pokhara lakeside and Sarangkot", text: "Every autumn production pauses for a three-day trip with staff and families: boat races, music evenings and storytelling.", image: "/images/sample-landscape.jpg", feature: true },
  { tag: "Twice a year", title: "Sauraha wildlife safari", text: "A weekend by the Rapti River, planned so our night-shift teams can rest and reconnect.", image: "/images/sample-landscape.jpg" },
  { tag: "Spring", title: "Nagarkot sunrise trek", text: "A dawn ridge hike and shared breakfast, with a graduation celebration for our apprentices.", image: "/images/sample-landscape.jpg" },
];

export const cricket = {
  title: "A friendly game of cricket",
  text: [
    "Colleagues and friends get together for a relaxed game of cricket and a bit of time outdoors.",
    "No league or tournament, just a friendly match, good company and a chance to enjoy the game.",
  ],
};
