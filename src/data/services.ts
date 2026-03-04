export type ServiceCategory = "consulting" | "technology_app" | "technology_infra";

export interface Service {
  slug: string;
  category: ServiceCategory;
  icon: string;
}

export const services: Service[] = [
  // Consulting
  { slug: "business-process-consulting", category: "consulting", icon: "GitBranch" },
  { slug: "technology-consulting", category: "consulting", icon: "Cpu" },
  { slug: "project-management", category: "consulting", icon: "ClipboardList" },
  // Technology - Application
  { slug: "rpa", category: "technology_app", icon: "Bot" },
  { slug: "erp", category: "technology_app", icon: "LayoutDashboard" },
  { slug: "crm", category: "technology_app", icon: "Users" },
  { slug: "remote-work", category: "technology_app", icon: "Laptop" },
  { slug: "risk-management", category: "technology_app", icon: "ShieldAlert" },
  { slug: "software-integration", category: "technology_app", icon: "Puzzle" },
  // Technology - Infrastructure
  { slug: "data-center", category: "technology_infra", icon: "Server" },
  { slug: "server", category: "technology_infra", icon: "HardDrive" },
  { slug: "user-support", category: "technology_infra", icon: "Headphones" },
  { slug: "network", category: "technology_infra", icon: "Network" },
  { slug: "security", category: "technology_infra", icon: "Shield" },
  { slug: "cloud", category: "technology_infra", icon: "Cloud" },
];

export function getServiceBySlug(slug: string) {
  return services.find((s) => s.slug === slug);
}

export function getServicesByCategory(category: ServiceCategory) {
  return services.filter((s) => s.category === category);
}

export function getRelatedServices(slug: string, limit = 3) {
  const service = getServiceBySlug(slug);
  if (!service) return [];
  return services
    .filter((s) => s.category === service.category && s.slug !== slug)
    .slice(0, limit);
}
