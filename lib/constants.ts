export const SITE = {
  name: "Timewise Labs",
  url: "https://timewiselabs.io",
  email: "hola@timewiselabs.io",
  calendly: "https://calendly.com/timewiselabs/30min",
  legalName: "Timewise Labs E.A.S. Unipersonal",
  ruc: "80149468",
};

export const NAV_KEYS = ["home", "projects", "services", "products", "about", "blog", "caseStudies", "contact"] as const;

export const NAV_HREFS: Record<(typeof NAV_KEYS)[number], string> = {
  home: "/",
  projects: "/#projects",
  products: "/#products",
  services: "/services",
  caseStudies: "/case-studies",
  blog: "/blog",
  about: "/about",
  contact: "/contact",
};

export const SERVICES = [
  { key: "aiConsulting", href: "/services/ai-consulting" },
  { key: "product", href: "/#products" },
  { key: "dataAnalytics", href: "/services/data-analytics" },
  { key: "aiTrainingData", href: "/services/ai-training-data" },
] as const;
