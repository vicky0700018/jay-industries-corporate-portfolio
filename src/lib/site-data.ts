export type Service = {
  id: string;
  title: string;
  category: string;
  short: string;
  description: string;
  benefits: string[];
  applications: string[];
  image: string;
};
export type Project = {
  id: string;
  title: string;
  category: string;
  image: string;
  description: string;
  location: string;
  status: string;
};
export type Industry = {
  id: string;
  title: string;
  description: string;
  applications: string[];
  image: string;
};
export type GalleryItem = { id: string; title: string; category: string; image: string };
export type Enquiry = {
  id: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  service: string;
  message: string;
  status: string;
  date: string;
};

export const PROJECT_STATUSES = ["Planned", "In Progress", "Completed", "On Hold"];
export const ENQUIRY_STATUSES = ["New", "In Review", "Contacted", "Closed"];
export const SERVICE_CATEGORIES = [
  "Installation",
  "Repair & Servicing",
  "Maintenance",
  "Inspection & Diagnostics",
  "Support & Optimization",
];

export const COMPANY = {
  name: "Jay Industries and Dynamics Private Limited",
  cin: "U33200PN2026PTC259392",
  incorporated: "19 August 2026",
  roc: "ROC Pune",
  status: "Active",
  nic: "33200 – Installation, repair and maintenance of industrial machinery and equipment",
  authorisedCapital: "₹5,00,000",
  paidUpCapital: "₹1,00,000",
};

const defaultContent = {
  heroHeading: "Engineering Excellence. Industrial Performance.",
  heroSubtitle: "Reliable Industrial Machinery Installation, Repair & Maintenance Solutions.",
  heroImage: "/assets/hero-industrial.jpg",
  introTitle: "Technical services built around industrial machinery",
  introText:
    "Jay Industries and Dynamics Private Limited is a Pune-based company focused on the installation, repair and maintenance of industrial machinery and equipment. We support industrial facilities with machinery installation, equipment repair, planned maintenance and on-site technical support — with a clear, methodical approach to every job.",
  introImage1: "/assets/intro-machinery.jpg",
  introImage2: "/assets/intro-factory.jpg",
  servicesTitle: "Core services for industrial machinery",
  servicesText:
    "From first installation to ongoing upkeep, our services cover the working life of industrial machinery and equipment.",
  whyTitle: "Why choose Jay Industries and Dynamics",
  whyText: "A focused, practical approach to industrial machinery work.",
  industriesTitle: "Industries we serve",
  industriesText: "Technical services for facilities that depend on machinery running as it should.",
  processTitle: "Our work process",
  processText: "Four clear steps, from understanding your requirement to final inspection.",
  projectsTitle: "Featured sample projects",
  projectsText:
    "Illustrative demonstration projects showing the kind of work we are set up to take on. They are sample content, not completed company projects.",
  ctaHeading: "Looking for Reliable Industrial Machinery Solutions?",
  ctaText:
    "Tell us about your machinery, equipment or maintenance requirement and our team will get back to you.",
  aboutOverview:
    "Jay Industries and Dynamics Private Limited is a private limited company incorporated on 19 August 2026 and registered with the Registrar of Companies, Pune. Our registered office is in Chinchwad East, Pune, Maharashtra — in one of India's established industrial belts.",
  aboutBusiness:
    "Our business activity falls under NIC code 33200: installation, repair and maintenance of industrial machinery and equipment. We work on machinery installation, equipment repair, preventive maintenance, inspection, troubleshooting, servicing, technical support and performance optimization for industrial facilities.",
  aboutImage: "/assets/about-overview.jpg",
  mission:
    "To provide dependable installation, repair and maintenance services that help industrial machinery run safely, efficiently and with minimal unplanned downtime.",
  vision:
    "To be a trusted technical services partner for industrial facilities, known for careful workmanship, clear communication and a professional approach.",
  expertise:
    "Our work centres on the mechanical side of industrial operations — positioning and commissioning machinery, restoring equipment to working condition, and keeping it maintained through structured inspection and servicing.",
  expertiseImage: "/assets/about-expertise.jpg",
  aboutBannerTitle: "About Us",
  aboutBannerText: "A Pune-based company dedicated to industrial machinery installation, repair and maintenance.",
  aboutBannerImage: "/assets/banner-about.jpg",
  servicesBannerTitle: "Our Services",
  servicesBannerText: "Installation, repair, maintenance and technical support for industrial machinery and equipment.",
  servicesBannerImage: "/assets/banner-services.jpg",
  industriesBannerTitle: "Industries We Serve",
  industriesBannerText: "Machinery services for manufacturing, engineering, production and processing facilities.",
  industriesBannerImage: "/assets/banner-industries.jpg",
  projectsBannerTitle: "Projects",
  projectsBannerText: "A portfolio of illustrative sample projects across our service areas.",
  projectsBannerImage: "/assets/banner-projects.jpg",
  contactBannerTitle: "Contact Us",
  contactBannerText: "Talk to our team about your industrial machinery requirement.",
  contactBannerImage: "/assets/banner-contact.jpg",
};
export type Content = typeof defaultContent;

const defaultContact = {
  address:
    "FL-J-302, Empire Square, Next to Auto Cluster, Chinchwad East, Pune, Maharashtra – 411019",
  phone: "",
  email: "",
  whatsapp: "",
  instagram: "https://www.instagram.com/",
};
export type Contact = typeof defaultContact;

const defaultSeo = {
  title: "Jay Industries and Dynamics Private Limited",
  description:
    "Industrial machinery installation, repair, maintenance and technical services from Jay Industries and Dynamics Private Limited, Chinchwad, Pune.",
  keywords:
    "industrial machinery installation, equipment repair, preventive maintenance, machinery inspection, Pune, Chinchwad",
  image: "/assets/hero-industrial.jpg",
};
export type Seo = typeof defaultSeo;

const defaultSettings = {
  brandName: "Jay Industries",
  brandTagline: "and Dynamics Pvt. Ltd.",
  logo: "",
  favicon: "/favicon.svg",
  footerText:
    "Industrial machinery installation, repair, maintenance and technical services from Chinchwad, Pune.",
  copyright: "Jay Industries and Dynamics Private Limited. All rights reserved.",
  facebook: "",
  linkedin: "",
};
export type Settings = typeof defaultSettings;

const s = (
  id: string,
  title: string,
  category: string,
  image: string,
  short: string,
  description: string,
  benefits: string[],
  applications: string[],
): Service => ({ id, title, category, image: `/assets/${image}.jpg`, short, description, benefits, applications });

const defaultServices: Service[] = [
  s(
    "installation",
    "Industrial Machinery Installation",
    "Installation",
    "service-installation",
    "Positioning, levelling, alignment and commissioning support for new or relocated machinery.",
    "We handle the installation of industrial machinery from unloading and positioning through levelling, alignment, anchoring and commissioning support. Each installation follows the equipment's requirements and the layout of your facility so the machine is ready for reliable operation.",
    ["Correct positioning and alignment from day one", "Structured, step-by-step installation", "Reduced risk of early operating issues"],
    ["New machine set-up", "Machinery relocation within a plant", "Production line additions"],
  ),
  s(
    "repair",
    "Industrial Equipment Repair",
    "Repair & Servicing",
    "service-repair",
    "Diagnosis and repair of mechanical faults to bring equipment back into working condition.",
    "When equipment stops performing, we identify the cause and carry out the mechanical repair — replacing worn components, correcting faults and reassembling the equipment so it can return to service.",
    ["Faults traced to their cause", "Worn or damaged parts addressed", "Equipment returned to service"],
    ["Motors, pumps and gearboxes", "Drive and transmission assemblies", "General plant equipment"],
  ),
  s(
    "preventive-maintenance",
    "Preventive Maintenance",
    "Maintenance",
    "service-maintenance",
    "Planned maintenance routines that help avoid unexpected breakdowns.",
    "Preventive maintenance keeps machinery in good condition through scheduled lubrication, adjustment, cleaning and component checks. A planned routine helps catch wear early and reduces the chance of unplanned stoppages.",
    ["Fewer unexpected breakdowns", "Longer equipment service life", "Maintenance planned around production"],
    ["Scheduled lubrication and adjustment", "Periodic maintenance visits", "Maintenance checklists for key machines"],
  ),
  s(
    "inspection",
    "Machinery Inspection",
    "Inspection & Diagnostics",
    "service-inspection",
    "Systematic checks of machine condition, wear and alignment.",
    "Our machinery inspections review the mechanical condition of your equipment — wear, alignment, fasteners, lubrication and general operating state — and give you a clear picture of what needs attention.",
    ["Clear view of machine condition", "Early identification of wear", "Supports maintenance planning"],
    ["Pre-maintenance assessment", "Periodic condition checks", "Post-installation checks"],
  ),
  s(
    "troubleshooting",
    "Mechanical Troubleshooting",
    "Inspection & Diagnostics",
    "service-troubleshooting",
    "Finding the root cause of vibration, noise, misalignment and other mechanical problems.",
    "Recurring mechanical problems need more than a quick fix. We work through the symptoms — abnormal noise, vibration, overheating, misalignment — to find the underlying cause and recommend the right corrective action.",
    ["Root cause identified, not just symptoms", "Targeted corrective action", "Less repeat downtime"],
    ["Abnormal vibration or noise", "Repeated component failures", "Alignment and fit issues"],
  ),
  s(
    "servicing",
    "Equipment Servicing",
    "Repair & Servicing",
    "service-servicing",
    "Routine servicing of industrial equipment including consumables and wear parts.",
    "Regular servicing keeps equipment running smoothly. We carry out routine service tasks such as replacing filters, belts and other wear parts, checking fluid levels and cleaning critical areas.",
    ["Equipment kept in serviceable condition", "Wear parts replaced on time", "Consistent service routine"],
    ["Compressors and utility equipment", "Pumps and auxiliary units", "General production equipment"],
  ),
  s(
    "technical-support",
    "Industrial Technical Support",
    "Support & Optimization",
    "service-support",
    "Technical assistance for your maintenance team on machinery-related questions.",
    "We provide technical support for machinery-related questions and tasks — from guidance on maintenance practices to on-site assistance when your team needs an extra pair of experienced hands.",
    ["Practical technical guidance", "Support for in-house maintenance teams", "Clear communication throughout"],
    ["On-site technical assistance", "Maintenance planning support", "Guidance during shutdown work"],
  ),
  s(
    "optimization",
    "Machinery Performance Optimization",
    "Support & Optimization",
    "service-optimization",
    "Adjustments and improvements that help machinery run closer to its intended performance.",
    "Machinery often runs below its potential because of small issues — misalignment, incorrect settings or worn components. We review how equipment is performing and make mechanical adjustments aimed at smoother, more efficient operation.",
    ["Smoother machine operation", "Attention to efficiency losses", "Informed improvement recommendations"],
    ["Alignment and balancing corrections", "Review of machine settings", "Addressing recurring slowdowns"],
  ),
];

const ind = (id: string, title: string, image: string, description: string, applications: string[]): Industry => ({
  id,
  title,
  description,
  applications,
  image: `/assets/${image}.jpg`,
});

const defaultIndustries: Industry[] = [
  ind("manufacturing", "Manufacturing Industries", "industry-manufacturing",
    "Manufacturing plants rely on presses, machine tools and handling equipment working together. We support installation, repair and maintenance of this machinery.",
    ["Press and machine tool installation", "Preventive maintenance routines", "Breakdown repair"]),
  ind("engineering", "Engineering Industries", "industry-engineering",
    "Engineering workshops depend on accurate, well-maintained machines. Our services help keep lathes, mills and related equipment in dependable condition.",
    ["Machine tool servicing", "Alignment and inspection", "Mechanical troubleshooting"]),
  ind("production-units", "Industrial Production Units", "industry-production",
    "Production units run on continuous flow. We assist with line equipment, conveyors and assembly machinery to help keep production moving.",
    ["Conveyor and line equipment maintenance", "Equipment servicing", "Performance optimization"]),
  ind("processing-plants", "Processing Plants", "industry-processing",
    "Processing plants use pumps, vessels, valves and rotating equipment. We provide mechanical maintenance and repair support for this equipment.",
    ["Pump and rotating equipment repair", "Scheduled maintenance", "Machinery inspection"]),
  ind("factory-operations", "Factory Operations", "industry-factory",
    "Day-to-day factory operations need machinery that is available when required. We offer technical support and maintenance for general factory equipment.",
    ["On-site technical support", "Planned shutdown maintenance", "Equipment relocation"]),
  ind("equipment-facilities", "Industrial Equipment Facilities", "industry-equipment",
    "Facilities with utility and auxiliary equipment — compressors, pumps and motors — benefit from regular servicing and timely repair.",
    ["Utility equipment servicing", "Motor and pump repair", "Condition checks"]),
];

const pr = (id: string, title: string, category: string, image: string, description: string, location: string, status: string): Project => ({
  id, title, category, description, location, status, image: `/assets/${image}.jpg`,
});

const defaultProjects: Project[] = [
  pr("p1", "Hydraulic Press Installation (Sample)", "Installation", "project-press-install",
    "Demonstration project: positioning, levelling and anchoring of a hydraulic press on a prepared foundation, followed by commissioning support.",
    "Pune, Maharashtra (illustrative)", "Completed"),
  pr("p2", "Conveyor System Overhaul (Sample)", "Maintenance", "project-conveyor",
    "Demonstration project: replacement of worn rollers and bearings on a belt conveyor, with belt tracking and tension adjustment.",
    "Chakan, Maharashtra (illustrative)", "In Progress"),
  pr("p3", "Industrial Gearbox Repair (Sample)", "Repair", "project-gearbox",
    "Demonstration project: strip-down, inspection and reassembly of an industrial gearbox including bearing and seal replacement.",
    "Pimpri-Chinchwad, Maharashtra (illustrative)", "Completed"),
  pr("p4", "Boiler Area Equipment Inspection (Sample)", "Inspection", "project-boiler",
    "Demonstration project: mechanical inspection of pumps, valves and auxiliary equipment in a utility area with a findings report.",
    "Ranjangaon, Maharashtra (illustrative)", "Planned"),
  pr("p5", "Packaging Line Alignment (Sample)", "Optimization", "project-packaging",
    "Demonstration project: alignment checks and mechanical adjustments on a packaging line to improve running consistency.",
    "Talegaon, Maharashtra (illustrative)", "In Progress"),
  pr("p6", "CNC Machine Condition Check (Sample)", "Inspection", "project-cnc-audit",
    "Demonstration project: geometric and spindle run-out checks on a CNC machining centre as part of a maintenance assessment.",
    "Bhosari, Maharashtra (illustrative)", "Completed"),
];

const defaultGallery: GalleryItem[] = [
  { id: "g1", title: "Fabrication and welding", category: "Workshop", image: "/assets/gallery-welding.jpg" },
  { id: "g2", title: "Bearings and spare parts", category: "Components", image: "/assets/gallery-bearings.jpg" },
  { id: "g3", title: "Overhead crane handling", category: "Factory", image: "/assets/gallery-crane.jpg" },
  { id: "g4", title: "Hydraulic power unit", category: "Components", image: "/assets/gallery-hydraulics.jpg" },
];

export type SiteData = {
  content: Content;
  contact: Contact;
  seo: Seo;
  settings: Settings;
  services: Service[];
  projects: Project[];
  projectCategories: string[];
  industries: Industry[];
  gallery: GalleryItem[];
  galleryCategories: string[];
  enquiries: Enquiry[];
};

export const defaultData: SiteData = {
  content: defaultContent,
  contact: defaultContact,
  seo: defaultSeo,
  settings: defaultSettings,
  services: defaultServices,
  projects: defaultProjects,
  projectCategories: ["Installation", "Repair", "Maintenance", "Inspection", "Optimization"],
  industries: defaultIndustries,
  gallery: defaultGallery,
  galleryCategories: ["Workshop", "Components", "Factory"],
  enquiries: [],
};

export const WHY_CHOOSE = [
  { icon: "factory", title: "Industrial-Focused Solutions", text: "Our services are built specifically around industrial machinery and equipment." },
  { icon: "headset", title: "Reliable Technical Support", text: "Clear, responsive technical assistance when your machinery needs attention." },
  { icon: "shield", title: "Quality-Oriented Work", text: "Careful workmanship and attention to detail on every task we take up." },
  { icon: "clock", title: "Efficient Maintenance Approach", text: "Planned, organised maintenance designed to limit disruption to your operations." },
  { icon: "clipboard", title: "Professional Service Management", text: "Structured scheduling, communication and follow-through from start to finish." },
  { icon: "users", title: "Customer-Focused Approach", text: "We listen first, then shape the work around your requirement." },
] as const;

export const PROCESS = [
  { title: "Requirement Understanding", text: "We discuss your machinery, the issue or installation scope, and what you need from the work." },
  { title: "Technical Assessment", text: "We assess the equipment and site conditions and plan the approach, tools and sequence." },
  { title: "Installation or Maintenance", text: "The work is carried out methodically — installing, repairing or maintaining the machinery." },
  { title: "Final Inspection and Support", text: "We check the completed work with you and remain available for follow-up support." },
];

export const VALUES = [
  { icon: "shield", title: "Integrity", text: "Honest assessments and straightforward communication." },
  { icon: "target", title: "Precision", text: "Attention to detail in every measurement and adjustment." },
  { icon: "check", title: "Safety", text: "Work planned and carried out with safety in mind." },
  { icon: "users", title: "Respect", text: "For our customers' time, people and premises." },
] as const;

export function registrationRows(address: string) {
  return [
    { label: "Company Name", value: COMPANY.name },
    { label: "CIN", value: COMPANY.cin },
    { label: "Incorporation Date", value: COMPANY.incorporated },
    { label: "Registrar of Companies", value: COMPANY.roc },
    { label: "Company Status", value: COMPANY.status },
    { label: "NIC Activity", value: COMPANY.nic },
    { label: "Authorised Capital", value: COMPANY.authorisedCapital },
    { label: "Paid-Up Capital", value: COMPANY.paidUpCapital },
    { label: "Registered Office", value: address },
  ];
}
