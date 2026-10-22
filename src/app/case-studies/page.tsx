import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PortfolioPageFrame from "@/components/PortfolioPageFrame";
import { caseStudies } from "@/data/caseStudies";

export const metadata: Metadata = {
  title: "Case Studies | Syauqi Suhaimi",
  description:
    "Read Syauqi Suhaimi's case studies on frontend architecture, interactive interfaces, form builders, workflows, and security engineering.",
  alternates: { canonical: "/case-studies" },
};

export default function CaseStudiesPage() {
  return (
    <PortfolioPageFrame currentPath="/case-studies">
      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-blue-300">Field Notes</p>
      <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Case Studies</h1>
      <p className="mt-3 max-w-2xl text-white/70">
        A closer look at the challenges, decisions, and outcomes behind selected work.
      </p>
      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        {caseStudies.map((study) => (
          <article key={study.id} className="overflow-hidden rounded-3xl border border-white/10 bg-white/5">
            <Link href={`/case-studies/${study.id}`} className="group block focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
              <div className="relative aspect-[16/9] overflow-hidden bg-zinc-900">
                <Image
                  src={study.heroImage}
                  alt=""
                  fill
                  sizes="(max-width: 640px) 100vw, 50vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="p-5">
                <p className="text-xs font-medium uppercase tracking-wide text-blue-300">{study.category}</p>
                <h2 className="mt-2 text-xl font-semibold group-hover:underline">{study.title}</h2>
                <p className="mt-2 text-sm leading-6 text-white/70">{study.subtitle}</p>
                <p className="mt-4 text-xs text-white/50">{study.date} · {study.readTime}</p>
              </div>
            </Link>
          </article>
        ))}
      </div>
    </PortfolioPageFrame>
  );
}
