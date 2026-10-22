import projectsData from "../../data/projects.json";

export type Project = {
  id: number;
  slug: string;
  title: string;
  description: string;
  type: string[];
  tech: string[];
  image: string;
  link: string;
};

export const projects: Project[] = projectsData;

export const getProjectBySlug = (slug: string) =>
  projects.find((project) => project.slug === slug);
