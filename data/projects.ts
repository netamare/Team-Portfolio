import type { Project } from "@/types";
export const projectCategories = ["All projects", "Web development", "Mobile", "Brand & product"];
export const projects: Project[] = [
  { title: "Forma Studio", category: "Web development", description: "A cinematic digital home for an independent creative practice.", stack: ["Next.js", "TypeScript", "Motion"], image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85", number: "01", github: "https://github.com/", demo: "https://example.com/" },
  { title: "Orbit Finance", category: "Mobile", description: "A calmer, clearer way to see your money moving in real time.", stack: ["React Native", "Node.js", "PostgreSQL"], image: "https://images.unsplash.com/photo-1551650975-87deedd944c3?auto=format&fit=crop&w=1200&q=85", number: "02", github: "https://github.com/", demo: "https://example.com/" },
  { title: "Northstar OS", category: "Brand & product", description: "A distinctive identity and product system for the next era of work.", stack: ["Figma", "Design systems", "React"], image: "https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&w=1200&q=85", number: "03", github: "https://github.com/", demo: "https://example.com/" },
];
