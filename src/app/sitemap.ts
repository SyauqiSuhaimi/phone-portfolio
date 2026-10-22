import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";
import { caseStudies } from "@/data/caseStudies";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://www.syauqisuhaimi.my";

  return [
    { url: `${baseUrl}/` },
    { url: `${baseUrl}/about` },
    { url: `${baseUrl}/projects` },
    ...projects.map((project) => ({ url: `${baseUrl}/projects/${project.slug}` })),
    { url: `${baseUrl}/case-studies` },
    ...caseStudies.map((study) => ({ url: `${baseUrl}/case-studies/${study.id}` })),
  ];
}
