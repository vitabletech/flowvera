export const services = [
  {
    slug: "water-treatment-systems",
    title: "Water Treatment Plants & Systems",
    description: "We supply water treatment plants designed to meet different water quality and industrial requirements.",
    image: "/assets/optimized/service-1.webp",
    details: "Discuss a treatment system around your source water, target water quality and operating capacity. Selection depends on a review of your application rather than a one-size-fits-all specification.",
    requirements: ["Water source and available water analysis", "Required flow rate and treated-water application", "Installation location and operating conditions"]
  },
  {
    slug: "ro-maintenance",
    title: "RO Maintenance & Technical Services",
    description: "From routine servicing to membrane replacement, we help keep your RO systems running smoothly.",
    image: "/assets/optimized/service-2.webp",
    details: "Contact the team about routine RO care, membrane replacement or an operating issue. Sharing the equipment details and recent performance readings helps identify the right next step.",
    requirements: ["RO system model and membrane configuration", "Recent flow, pressure and water-quality readings", "Maintenance history and description of the issue"]
  },
  {
    slug: "membranes-filtration",
    title: "Membranes, Filtration & Ion Exchange",
    description: "Find the right membranes, filter media and ion exchange products for your water treatment needs.",
    image: "/assets/optimized/service-3.webp",
    details: "Explore membrane, filtration and ion exchange options for your process. Compatibility, water chemistry and required output should be reviewed before a product is selected.",
    requirements: ["Existing element, cartridge or vessel dimensions", "Source-water analysis and required water quality", "Quantity and replacement or new-installation requirements"]
  },
  {
    slug: "specialty-chemicals",
    title: "Specialty Water Treatment Chemicals",
    description: "Discuss antiscalants, biocides, corrosion and scale inhibitors, molybdate and acidic cleaners for your treatment process.",
    image: "/assets/optimized/chemicals.webp",
    details: "Chemical selection and dosing depend on water chemistry, equipment compatibility and operating conditions. Ask the team for application-specific guidance and relevant safety documentation before use.",
    requirements: ["Water analysis and treatment application", "Existing equipment and chemical programme", "Required quantity and available safety specifications"]
  }
];

export function serviceHref(slug: string): string {
  return `/products/${slug}/`;
}

export const publicPages = [
  { title: "Home", href: "/" },
  { title: "About Us", href: "/about-us/" },
  { title: "Products & Services", href: "/products/" },
  ...services.map((service) => ({ title: service.title, href: serviceHref(service.slug) })),
  { title: "Request a Quotation", href: "/enquiry/" },
  { title: "Sitemap", href: "/site-map/" }
];
