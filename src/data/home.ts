// DUMMY content for the Home page. Replace temporary image assets before launch.
export type Slide = {
  badge: string; title: string; text: string;
  cta: { label: string; href: string };
  cta2: { label: string; href: string };
  specs: { value: string; label: string }[];
  caption: string; image?: string;
};

export const slides: Slide[] = [
  {
    badge: "Hetauda Industrial District",
    title: "Nepal’s pioneer in precision adhesive solutions",
    text: "Made in Makwanpur to hold through humid Terai summers and cold Himalayan storage, from the factory gate to the last mile.",
    cta: { label: "See our factory", href: "/products" },
    cta2: { label: "Contact the plant", href: "/contact" },
    specs: [
      { value: "45–52 µm", label: "Film thickness" },
      { value: "8.5 N/cm", label: "Tensile strength" },
      { value: "100%", label: "Solvent-free" },
    ],
    caption: "BOPP industrial packaging tape",
    image: "/images/sample-factory.jpg",
  },
  {
    badge: "Flexo print line",
    title: "Custom printed brand and security tapes",
    text: "Put your logo on every carton and make tampering obvious. Up to four colours on a strong acrylic adhesive.",
    cta: { label: "View print options", href: "/products" },
    cta2: { label: "Talk to us", href: "/contact" },
    specs: [
      { value: "4 colour", label: "Flexo printing" },
      { value: "Tamper", label: "Evident" },
      { value: "In-house", label: "Proofing" },
    ],
    caption: "Custom printed sealing tape",
    image: "/images/sample-engineer.jpg",
  },
  {
    badge: "Heavy-duty range",
    title: "Duct, cloth and masking tapes built for the job site",
    text: "Waterproof cloth tape for bundling and ducts, crepe masking tape that peels clean after paint and heat.",
    cta: { label: "Browse the range", href: "/products" },
    cta2: { label: "Get in touch", href: "/contact" },
    specs: [
      { value: "120 °C", label: "Masking tape heat limit" },
      { value: "14 N/25mm", label: "Cloth tape peel" },
      { value: "0", label: "Residue on peel" },
    ],
    caption: "Duct and masking tape",
    image: "/images/product-duct-placeholder.png",
  },
];

export const loyaltyHighlights = [
  { value: "1,200+", title: "Business customers", text: "Logistics hubs, packing lines and distributors across Nepal." },
  { value: "100%", title: "Batches tested", text: "Every lot is checked for peel, tack and shear before dispatch." },
  { value: "99.8%", title: "On-time dispatch", text: "Daily trucks from Hetauda to all seven provinces." },
];

export const testimonials = [
  {
    quote: "Transit bursting disappeared in the hot Terai months after we moved to their 50-micron tape. Dispatch from Hetauda arrives within hours.",
    name: "Customer Name", role: "Logistics Operations, Birgunj", // DUMMY
  },
  {
    quote: "Our automatic taping machines need even thickness. Since switching, roll breaks and line stoppages have stopped.",
    name: "Customer Name", role: "Plant Maintenance Lead, Kathmandu", // DUMMY
  },
  {
    quote: "We have stocked their masking and cloth tapes for nine years. Contractors ask for them by name.",
    name: "Customer Name", role: "Distributor, Pokhara", // DUMMY
  },
];

export const dispatchHubs = ["Birgunj", "Kathmandu Valley", "Pokhara & West", "Biratnagar & East", "Butwal / Nepalgunj"];

export const qualityPoints = [
  { title: "ISO 9001:2015", text: "A certified quality system covers raw film inspection, coat weight and packing." },
  { title: "ASTM-based testing", text: "180° peel adhesion, rolling-ball tack and static shear on every production lot." },
  { title: "Solvent-free adhesive", text: "Water-based and hot-melt systems with no VOC fumes on the packing floor." },
  { title: "RoHS compliant", text: "No hazardous heavy metals, so tapes are safe for export packaging." },
];
