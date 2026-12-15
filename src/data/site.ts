// ─────────────────────────────────────────────────────────────
// SITE-WIDE COMPANY INFO — all values below are DUMMY.
// Replace once with the real details; every page and the footer
// read from here.
// ─────────────────────────────────────────────────────────────
export const site = {
  name: "Shiva Om Industries",
  legalName: "Shiva Om Industries",
  tagline: "Pioneering Nepal’s adhesive backbone",
  description:
    "Tape manufacturing and supply from Hetauda, Makwanpur, Nepal.",
  established: 2008,
  phone: "9862905048",
  altPhone: "9855071988",
  mobile: "057-413231",
  email: "shivaomindustries@gmail.com",
  salesEmail: "shivaomindustries@gmail.com",
  adminEmail: "shivaomindustries@gmail.com",
  hours: "Sunday – Friday, 09:00 – 17:00",
  closed: "Closed on Saturdays",
  address: [
    "Hetauda-8",
    "Makwanpur, Nepal",
  ],
  liaisonAddress: [],
  certifications: "",
};

export const tel = (n: string) => `tel:${n.replace(/[^+\d]/g, "")}`;
export const yearsServing = () => new Date().getFullYear() - site.established;

export const nav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/products", label: "Products & Factory" },
  { href: "/contact", label: "Contact Us" },
];
