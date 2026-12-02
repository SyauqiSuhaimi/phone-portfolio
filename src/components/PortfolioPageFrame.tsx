import Link from "next/link";
import type { ReactNode } from "react";

const navigation = [
  { href: "/", label: "Phone" },
  { href: "/about", label: "About" },
  { href: "/projects", label: "Projects" },
  { href: "/case-studies", label: "Case Studies" },
];

export default function PortfolioPageFrame({
  children,
  currentPath,
}: {
  children: ReactNode;
  currentPath: string;
}) {
  return (
    <main className="h-dvh overflow-y-auto bg-zinc-950 bg-[url('/wallpaper.avif')] bg-cover bg-center pl-[max(0.75rem,env(safe-area-inset-left))] pr-[max(0.75rem,env(safe-area-inset-right))] pt-[max(0.75rem,env(safe-area-inset-top))] pb-[max(0.75rem,env(safe-area-inset-bottom))] text-white sm:pl-[max(1.5rem,env(safe-area-inset-left))] sm:pr-[max(1.5rem,env(safe-area-inset-right))] sm:pt-[max(2rem,env(safe-area-inset-top))] sm:pb-[max(2rem,env(safe-area-inset-bottom))]">
      <div className="mx-auto min-h-full max-w-5xl overflow-hidden rounded-[2rem] border border-white/20 bg-zinc-950/90 shadow-2xl backdrop-blur-xl">
        <header className="border-b border-white/10 px-5 py-4 sm:px-8">
          <div className="mb-4 flex items-center justify-between gap-4">
            <Link href="/" className="text-sm font-semibold tracking-wide text-white">
              Syauqi OS
            </Link>
            <span className="rounded-full bg-white/10 px-3 py-1 text-xs text-white/70">
              Portfolio
            </span>
          </div>
          <nav aria-label="Portfolio pages" className="flex flex-wrap gap-2">
            {navigation.map(({ href, label }) => {
              const isCurrent =
                href === "/"
                  ? currentPath === "/"
                  : currentPath === href || currentPath.startsWith(`${href}/`);

              return (
                <Link
                  key={href}
                  href={href}
                  aria-current={isCurrent ? "page" : undefined}
                  className={`rounded-full px-3 py-1.5 text-sm transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                    isCurrent
                      ? "bg-white text-zinc-950"
                      : "bg-white/10 text-white/80 hover:bg-white/20 hover:text-white"
                  }`}
                >
                  {label}
                </Link>
              );
            })}
          </nav>
        </header>
        <div className="select-text px-5 py-8 sm:px-8 sm:py-10">{children}</div>
      </div>
    </main>
  );
}
