import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PortfolioPageFrame from "@/components/PortfolioPageFrame";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Projects | Syauqi Suhaimi",
  description:
    "Explore web apps, SaaS products, and websites built by Syauqi Suhaimi, including the technologies and ideas behind each project.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return (
    <PortfolioPageFrame currentPath="/projects">
      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-blue-300">App Store</p>
      <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Projects</h1>
      <p className="mt-3 max-w-2xl text-white/70">
        A selection of products and websites I have worked on. Open a project for
        its details and technology stack.
      </p>
      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        {projects.map((project) => (
          <article key={project.id} className="overflow-hidden rounded-3xl border border-white/10 bg-white/5">
            <Link href={`/projects/${project.slug}`} className="group block focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
              <div className="relative aspect-[16/10] overflow-hidden bg-zinc-900">
                <Image
                  src={project.image}
                  alt={`${project.title} project preview`}
                  fill
                  sizes="(max-width: 640px) 100vw, 50vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="p-5">
                <p className="text-xs font-medium uppercase tracking-wide text-blue-300">{project.type.join(" · ")}</p>
                <h2 className="mt-2 text-xl font-semibold group-hover:underline">{project.title}</h2>
                <p className="mt-2 line-clamp-3 text-sm leading-6 text-white/70">{project.description}</p>
                <span className="mt-4 inline-block text-sm font-semibold text-white">View project details →</span>
              </div>
            </Link>
          </article>
        ))}
      </div>
    </PortfolioPageFrame>
  );
}
