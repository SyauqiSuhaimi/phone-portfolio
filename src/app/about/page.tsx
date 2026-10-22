import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PortfolioPageFrame from "@/components/PortfolioPageFrame";
import workExperience from "../../../data/work-experience.json";

export const metadata: Metadata = {
  title: "About Syauqi Suhaimi | Fullstack Developer",
  description:
    "Meet Syauqi Suhaimi, a fullstack developer based in Malaysia. Explore his experience building web applications and user-focused interfaces.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <PortfolioPageFrame currentPath="/about">
      <div className="grid gap-7 md:grid-cols-[160px_1fr] md:items-start">
        <Image
          src="/profile_pic.jpeg"
          alt="Syauqi Suhaimi"
          width={160}
          height={160}
          className="h-32 w-32 rounded-3xl border border-white/20 object-cover shadow-lg md:h-40 md:w-40"
          priority
        />
        <div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-blue-300">
            About Me
          </p>
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Hi, I&apos;m Syauqi Suhaimi.
          </h1>
          <p className="mt-3 text-lg text-white/80">Fullstack Developer based in Malaysia</p>
          <p className="mt-5 max-w-2xl leading-7 text-white/75">
            I build web and app experiences with a focus on front-end development,
            performance, and user experience. I enjoy turning complex requirements
            into reusable, reliable interfaces and collaborating across teams to
            deliver useful software.
          </p>
          <div className="mt-6 flex flex-wrap gap-3 text-sm">
            <Link href="/projects" className="rounded-full bg-white px-4 py-2 font-semibold text-zinc-950 hover:bg-white/90">
              View projects
            </Link>
            <Link href="/case-studies" className="rounded-full border border-white/20 px-4 py-2 font-semibold text-white hover:bg-white/10">
              Read case studies
            </Link>
          </div>
        </div>
      </div>

      <section aria-labelledby="experience-heading" className="mt-12">
        <h2 id="experience-heading" className="text-2xl font-bold">Experience</h2>
        <div className="mt-5 grid gap-4">
          {workExperience.map((role) => (
            <article key={`${role.company}-${role.year}`} className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <p className="text-xs font-medium uppercase tracking-wide text-blue-300">{role.year}</p>
              <h3 className="mt-2 text-lg font-semibold">{role.position}</h3>
              <p className="text-sm text-white/70">{role.company}</p>
              <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-6 text-white/75">
                {role.jd.map((detail) => <li key={detail}>{detail}</li>)}
              </ul>
              <p className="mt-4 text-xs text-white/55">{role.tech.join(" · ")}</p>
            </article>
          ))}
        </div>
      </section>
    </PortfolioPageFrame>
  );
}
