import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import PortfolioPageFrame from "@/components/PortfolioPageFrame";
import { getProjectBySlug, projects } from "@/data/projects";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) return { title: "Project Not Found" };

  return {
    title: `${project.title} | Syauqi Suhaimi`,
    description: project.description,
    alternates: { canonical: `/projects/${project.slug}` },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  return (
    <PortfolioPageFrame currentPath={`/projects/${slug}`}>
      <article>
        <Link href="/projects" className="text-sm font-semibold text-blue-300 hover:underline">← All projects</Link>
        <p className="mt-8 text-xs font-semibold uppercase tracking-[0.2em] text-blue-300">{project.type.join(" · ")}</p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">{project.title}</h1>
        <p className="mt-4 max-w-3xl text-lg leading-8 text-white/75">{project.description}</p>
        <div className="relative mt-8 aspect-[16/9] max-w-3xl overflow-hidden rounded-3xl border border-white/10 bg-zinc-900">
          <Image
            src={project.image}
            alt={`${project.title} project preview`}
            fill
            sizes="(max-width: 768px) 100vw, 768px"
            className="object-cover"
            priority
          />
        </div>
        <section aria-labelledby="technologies-heading" className="mt-10">
          <h2 id="technologies-heading" className="text-2xl font-bold">Technology Stack</h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {project.tech.map((technology) => (
              <li key={technology} className="rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-sm text-white/85">{technology}</li>
            ))}
          </ul>
        </section>
        <a
          href={project.link}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-10 inline-block rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-zinc-950 hover:bg-white/90"
        >
          Open project ↗
        </a>
      </article>
    </PortfolioPageFrame>
  );
}
