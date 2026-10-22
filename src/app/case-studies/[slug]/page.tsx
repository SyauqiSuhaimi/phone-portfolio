import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import PortfolioPageFrame from "@/components/PortfolioPageFrame";
import { caseStudies, type CaseStudyBlock } from "@/data/caseStudies";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudies.map((study) => ({ slug: study.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const study = caseStudies.find((item) => item.id === slug);

  if (!study) return { title: "Case Study Not Found" };

  return {
    title: `${study.title} | Syauqi Suhaimi`,
    description: study.subtitle,
    alternates: { canonical: `/case-studies/${study.id}` },
  };
}

function StudyBlock({ block }: { block: CaseStudyBlock }) {
  switch (block.type) {
    case "heading":
      return <h2 className="mt-10 text-2xl font-bold">{block.content}</h2>;
    case "text":
      return <p className="mt-4 leading-7 text-white/75">{block.content}</p>;
    case "image":
      return (
        <figure className="mt-8">
          <Image
            src={block.src}
            alt={block.caption ?? "Case study illustration"}
            width={1000}
            height={600}
            sizes="(max-width: 768px) 100vw, 768px"
            className="h-auto w-full rounded-2xl border border-white/10"
          />
          {block.caption && <figcaption className="mt-2 text-sm text-white/55">{block.caption}</figcaption>}
        </figure>
      );
    case "code":
      return (
        <figure className="mt-8 overflow-hidden rounded-2xl border border-white/10 bg-black/60">
          <p className="border-b border-white/10 px-4 py-2 text-xs uppercase tracking-wide text-white/55">{block.language}</p>
          <pre className="overflow-x-auto p-4 text-sm leading-6 text-white/80"><code>{block.code}</code></pre>
          {block.caption && <figcaption className="px-4 pb-3 text-xs text-white/55">{block.caption}</figcaption>}
        </figure>
      );
    case "demo":
      return (
        <aside className="mt-8 rounded-2xl border border-blue-300/20 bg-blue-300/10 p-5">
          <p className="text-sm font-semibold text-blue-200">Interactive demo</p>
          <p className="mt-2 text-sm leading-6 text-white/75">{block.caption ?? "Try this demo in the phone portfolio."}</p>
          <p className="mt-2 text-sm text-white/65">
            Open the <Link href="/" className="font-semibold text-blue-200 underline">phone portfolio</Link> and select the Case Study app to try it.
          </p>
        </aside>
      );
  }
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const study = caseStudies.find((item) => item.id === slug);
  if (!study) notFound();

  return (
    <PortfolioPageFrame currentPath={`/case-studies/${slug}`}>
      <article className="mx-auto max-w-3xl">
        <Link href="/case-studies" className="text-sm font-semibold text-blue-300 hover:underline">← All case studies</Link>
        <p className="mt-8 text-xs font-semibold uppercase tracking-[0.2em] text-blue-300">{study.category}</p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">{study.title}</h1>
        <p className="mt-4 text-lg leading-8 text-white/75">{study.subtitle}</p>
        <p className="mt-3 text-sm text-white/50">{study.date} · {study.readTime} · Syauqi Suhaimi</p>
        <div className="relative mt-8 aspect-[16/9] overflow-hidden rounded-3xl border border-white/10 bg-zinc-900">
          <Image src={study.heroImage} alt="" fill sizes="(max-width: 768px) 100vw, 768px" className="object-cover" priority />
        </div>
        <div className="mt-8">
          {study.content.map((block, index) => <StudyBlock key={`${block.type}-${index}`} block={block} />)}
        </div>
        <Link href="/case-studies" className="mt-12 inline-block text-sm font-semibold text-blue-300 hover:underline">← More case studies</Link>
      </article>
    </PortfolioPageFrame>
  );
}
