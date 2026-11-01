// ─────────────────────────────────────────────────────────────
// SITE-WIDE COMPANY INFO — all values below are DUMMY.
// Replace once with the real details; every page and the footer
// read from here.
// ─────────────────────────────────────────────────────────────
export const site = {
  name: "Hetauda Tapes & Adhesives",
  legalName: "Hetauda Tapes & Adhesives Industries Pvt. Ltd.",
  tagline: "Pioneering Nepal’s adhesive backbone",
  description:
    "BOPP packaging tapes, masking tapes, duct tapes and custom printed tapes, manufactured in Hetauda Industrial District, Makwanpur, Nepal.",
  established: 2008,
  phone: "+977-57-520000",
  altPhone: "+977-57-520111",
  mobile: "+977-9800000000",
  email: "info@hetaudatapes.com.np",
  salesEmail: "sales@hetaudatapes.com.np",
  adminEmail: "admin@hetaudatapes.com.np",
  hours: "Sunday – Friday, 08:00 – 18:00 NST",
  closed: "Closed on Saturdays and public holidays",
  address: [
    "Plot 42-B, Sector 3",
    "Hetauda Industrial District (HID)",
    "Hetauda, Makwanpur",
    "Bagmati Province, Nepal",
  ],
  liaisonAddress: ["New Road / Teku Commercial Hub", "Kathmandu Metropolitan City", "Bagmati Province, Nepal"],
  certifications: "ISO 9001:2015 & RoHS Certified",
};

export const tel = (n: string) => `tel:${n.replace(/[^+\d]/g, "")}`;
export const yearsServing = () => new Date().getFullYear() - site.established;

export const nav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/products", label: "Products & Factory" },
  { href: "/contact", label: "Contact Us" },
];
