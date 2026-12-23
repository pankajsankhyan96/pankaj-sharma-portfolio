export const profile = {
  name: "Pankaj Sharma",
  role: "Full-Stack Software Engineer",
  location: "India · IST",
  availability: "Available for full-time freelance work",
  email: "pss18101996@gmail.com",
  phone: "+91 8262870633",
  phoneHref: "tel:+918262870633",
  whatsapp: "https://wa.me/918262870633",
  linkedin: "https://linkedin.com/in/pankaj-sharma-bbb371208",
  photo: "/pankaj-sharma.jpg",
  resume: "/Pankaj-Sharma-Resume.pdf",
  headline: "I build software your business can run.",
  lede: "Web apps, dashboards, websites, WordPress plugins, and desktop tools for teams that need reliable product work. 5 years shipping production software for US and international products.",
  contactHeadline: "Let's build your next product.",
  contactLede:
    "If you need a web app, dashboard, website, WordPress plugin, or desktop tool, tell me about it. I am available for full-time freelance work and reply with next steps, scope, and a quote.",
};

export const proof = [
  { value: "5 years", label: "Production experience" },
  { value: "Live work", label: "Products you can open" },
  { value: "Full-stack", label: "Frontend, backend, and apps" },
  { value: "Full-time", label: "Freelance availability" },
];

export const services = [
  {
    title: "Business web apps and dashboards",
    text: "Admin panels, CRMs, reporting tools, and internal platforms your staff can use every day.",
  },
  {
    title: "Websites for growing businesses",
    text: "Company sites with search, locations, content, and a clear path for customers to enquire.",
  },
  {
    title: "WordPress plugins and CMS work",
    text: "Custom plugins, SEO tools, and product features that live inside WordPress.",
  },
  {
    title: "Desktop apps",
    text: "Windows and Electron apps with device control, updates, and a simple user flow.",
  },
];

export const projects = [
  {
    id: "ricochet",
    name: "Ricochet",
    type: "Supplier operations platform",
    audience: "Operations teams managing supplier data and outreach",
    role: "Full-stack engineer across core product features",
    stack: [
      "React",
      "Node.js",
      "PostgreSQL",
      "Elasticsearch",
      "AWS S3",
      "Twilio",
      "Google",
      "Microsoft",
      "APILayer",
      "ZeroBounce",
      "Parserator",
      "Lob",
    ],
    summary:
      "A working platform where staff import supplier lists, verify contact data, match records, run campaigns, call and email suppliers, send direct mail, and review reports.",
    points: [
      "List import for bringing supplier data into the platform",
      "Supplier search with Elasticsearch, and file storage in Amazon S3",
      "Phone verification with APILayer and email verification with ZeroBounce",
      "US address parsing with Parserator",
      "Calling feature using Twilio",
      "Email integration with Google and Microsoft",
      "Mailing and direct mail with Lob",
      "Dashboard metrics, campaigns, task queues, reports, and analytics",
    ],
    href: "https://app.ricochetapp.io/",
    hrefLabel: "Open live product",
    live: true,
    note: "Some supplier details in these screenshots are blurred for privacy.",
    images: [
      { src: "/projects/ricochet-dashboard.jpg", alt: "Ricochet dashboard with supplier metrics" },
      { src: "/projects/ricochet-campaigns.jpg", alt: "Ricochet campaign management screen" },
      { src: "/projects/ricochet-tasks.jpg", alt: "Ricochet task queue screen" },
      { src: "/projects/ricochet-reports.jpg", alt: "Ricochet reports screen with private data blurred" },
      { src: "/projects/ricochet-analytics.jpg", alt: "Ricochet analytics dashboard" },
    ],
  },
  {
    id: "tinylink",
    name: "TinyLinkCreator",
    type: "URL shortener web app",
    audience: "People and teams who need short links with click tracking",
    role: "Full-stack engineer",
    stack: ["React", "Material UI", "REST API", "PostgreSQL"],
    summary:
      "A live short-link app where users create an account, turn long URLs into short links, organize them, and review click analytics.",
    points: [
      "Signup, login, and account password change",
      "Create short links with optional custom codes, folders, and tags",
      "Click analytics for totals, human clicks, unique IPs, countries, cities, browsers, and referrers",
      "Trash with restore, plus admin views for users, links, and statistics",
    ],
    href: "https://app.tinylinkcreator.com.in/app",
    hrefLabel: "Open live app",
    live: true,
    note: "Some account and link details in these screenshots are blurred for privacy.",
    images: [
      { src: "/projects/tinylink-links.jpg", alt: "TinyLinkCreator create and manage short links" },
      { src: "/projects/tinylink-analytics.jpg", alt: "TinyLinkCreator click analytics dashboard" },
      { src: "/projects/tinylink-admin-links.jpg", alt: "TinyLinkCreator admin view of all short links" },
      { src: "/projects/tinylink-trash.jpg", alt: "TinyLinkCreator trash links screen" },
      { src: "/projects/tinylink-account.jpg", alt: "TinyLinkCreator account and password screen" },
    ],
  },
  {
    id: "eurocharged",
    name: "Eurocharged",
    type: "Automotive business website",
    audience: "Drivers looking for ECU tuning and a nearby dealer",
    role: "Full-stack engineer on the customer-facing platform",
    stack: ["React", "Node.js", "MySQL", "JavaScript", "HTML", "CSS"],
    summary:
      "A live customer website where visitors search a vehicle, compare tuning options, find a franchise location, and send an enquiry.",
    points: [
      "Public marketing and service pages",
      "Vehicle brand, model, and year search",
      "Location and dealer discovery",
      "Lead and contact paths for customers",
    ],
    href: "https://www.eurocharged.com/",
    hrefLabel: "Visit live website",
    live: true,
    images: [
      { src: "/projects/eurocharged-home.jpg", alt: "Eurocharged homepage with vehicle search" },
      { src: "/projects/eurocharged-locations.jpg", alt: "Eurocharged franchise locations map" },
      { src: "/projects/eurocharged-brands.jpg", alt: "Eurocharged tuning brands page" },
      { src: "/projects/eurocharged-tuning.jpg", alt: "Eurocharged vehicle tuning details page" },
    ],
  },
  {
    id: "guilds",
    name: "Guilds Control",
    type: "Desktop lighting app",
    audience: "Customers personalizing LED lighting on a gaming setup",
    role: "Desktop app engineer",
    stack: ["Electron", "Windows", "Auto-update"],
    summary:
      "A Windows and Mac desktop app for lighting control, including device connect and an auto-update flow so users stay on the current version.",
    points: [
      "Desktop app for lighting control",
      "Auto-update feature",
      "Windows and Mac downloads from the Guilds site",
    ],
    href: "https://guilds.sg/pages/software",
    hrefLabel: "View app download page",
    live: true,
    note: "Desktop app screens showing device connect and auto-update.",
    images: [
      { src: "/projects/guilds-connect.jpg", alt: "Guilds Control desktop app connect screen" },
      { src: "/projects/guilds-update.jpg", alt: "Guilds Control auto-update screen" },
    ],
  },
  {
    id: "definiteseo",
    name: "DefiniteSEO",
    type: "WordPress SEO plugin",
    audience: "Site owners who need SEO checks inside WordPress",
    role: "PHP / WordPress engineer",
    stack: ["PHP", "WordPress", "JavaScript", "MySQL"],
    summary:
      "A public WordPress plugin with a setup wizard, content scoring, schema, sitemaps, redirects, and AI-assisted SEO tools.",
    points: [
      "WordPress plugin architecture and admin screens",
      "On-page SEO, readability, and content checks",
      "Schema, sitemaps, redirects, and social metadata",
    ],
    href: "https://wordpress.org/plugins/seo-with-definite-seo/",
    hrefLabel: "View public plugin",
    live: true,
    images: [{ src: "/projects/definiteseo.png", alt: "DefiniteSEO WordPress plugin dashboard" }],
  },
  {
    id: "hihellohr",
    name: "HiHelloHR",
    type: "HRMS software",
    audience: "HR teams and employees managing daily staff operations",
    role: "Full-stack engineer",
    stack: ["PHP", "MySQL", "React"],
    summary:
      "HRMS software for attendance, leave, payroll, and staff operations, used by HR teams and employees.",
    points: [
      "Attendance, leave, and payroll workflows",
      "Staff and asset management",
      "HR reporting for day-to-day operations",
    ],
    href: "",
    hrefLabel: "",
    live: false,
    note: "I can walk you through the product screens on a call.",
    images: [],
  },
];

export const process = [
  {
    step: "01",
    title: "Share the goal",
    text: "Tell me what you need, who will use it, and the must-have features.",
  },
  {
    step: "02",
    title: "Scope and quote",
    text: "I send a clear scope, timeline, and quote before work starts.",
  },
  {
    step: "03",
    title: "Build and review",
    text: "I build in stages, share progress, and adjust with your feedback.",
  },
  {
    step: "04",
    title: "Handover",
    text: "You get the code, access, and a short walkthrough so the project can keep moving.",
  },
];

export const skills = [
  "React",
  "Node.js",
  "JavaScript",
  "PHP",
  "PostgreSQL",
  "MySQL",
  "Sequelize",
  "Elasticsearch",
  "AWS S3",
  "WordPress",
  "Electron",
  "Twilio",
  "HTML",
  "CSS",
];

