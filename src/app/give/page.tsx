import type { Metadata } from "next";
import { pageMeta } from "@/lib/meta";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, ChatLines, Church, Globe, MapPin, Megaphone } from "iconoir-react";
import { Container } from "@/components/site/container";
import { site } from "@/content/site";

export const metadata: Metadata = pageMeta("Give", "Support Digital Strategies Ethiopia from Ethiopia or from anywhere in the world.");

/** The two ways to give. A link still set to "#" shows as "Coming soon". */
const ways = [
  {
    icon: MapPin,
    where: "From Ethiopia",
    how: "EasyGive",
    text: "Our giving platform, on trusted local payment systems.",
    cta: "Give with EasyGive",
    href: site.links.easyGive,
  },
  {
    icon: Globe,
    where: "From abroad",
    how: "Give online",
    text: "Give securely from anywhere in the world.",
    cta: "Give internationally",
    href: site.links.giveInternational,
  },
];

/** What gifts carry forward: the three things we do every day (no invented costs). */
const goesTo = [
  { icon: Megaphone, title: "Gospel campaigns", text: "Easter, Christmas and New Year, on every screen." },
  { icon: ChatLines, title: "Mentors", text: "Someone to answer every person who reaches out." },
  { icon: Church, title: "Training", text: "Churches equipped for digital mission." },
];

/**
 * Give: an action page like Partner. The title in two lines with a soft
 * animated stack of what gifts carry, then the two ways to give straight away.
 */
export default function GivePage() {
  return (
    <>
      <style>{CSS}</style>
      <Container className="grid grid-cols-1 items-center gap-12 pt-10 pb-16 sm:pt-16 lg:grid-cols-12 lg:gap-10 lg:pb-20">
        <div className="lg:col-span-7">
          <p className="gv-rise text-sm font-semibold tracking-[0.14em] text-primary/80 uppercase" style={{ "--i": 0 } as React.CSSProperties}>
            Give
          </p>
          <h1 className="mt-5 text-5xl leading-[1.02] font-medium sm:text-6xl xl:text-7xl">
            <span className="gv-line" style={{ "--i": 0 } as React.CSSProperties}>
              <span>God loves</span>
            </span>
            <span className="gv-line text-primary" style={{ "--i": 1 } as React.CSSProperties}>
              <span>
                a <span className="gv-mark">cheerful</span> giver.
              </span>
            </span>
          </h1>
          <p className="gv-rise mt-6 text-sm font-semibold tracking-[0.14em] text-primary uppercase" style={{ "--i": 1 } as React.CSSProperties}>
            2 Corinthians 9:7
          </p>
        </div>

        {/* what a gift carries: three cards that drop in and gently bob */}
        <ul className="relative mx-auto flex w-full max-w-md flex-col gap-3 lg:col-span-5" aria-label="Your gift supports">
          {goesTo.map((g, i) => (
            <li
              key={g.title}
              className="gv-card flex items-center gap-4 rounded-md bg-muted p-5"
              style={{ "--i": i, "--r": `${[-1, 0.8, -0.5][i]}deg`, marginLeft: `${[0, 2.5, 1][i]}rem` } as React.CSSProperties}
            >
              <span className="grid size-12 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground">
                <g.icon className="size-5" aria-hidden />
              </span>
              <span>
                <span className="block text-lg font-semibold">{g.title}</span>
                <span className="block text-sm text-muted-foreground">{g.text}</span>
              </span>
            </li>
          ))}
        </ul>
      </Container>

      {/* the two ways to give */}
      <Container className="pb-12">
        <ul className="grid grid-cols-1 overflow-hidden rounded-md md:grid-cols-2">
          {ways.map((w, i) => {
            const ready = w.href && w.href !== "#";
            return (
              <li
                key={w.where}
                className={i === 0 ? "bg-primary text-primary-foreground" : "bg-accent text-foreground"}
              >
                <div className="flex h-full min-h-80 flex-col p-8 sm:p-12">
                  <w.icon className="size-8" aria-hidden />
                  <p className="mt-10 text-sm font-semibold tracking-[0.14em] uppercase opacity-80">{w.where}</p>
                  <h2 className="mt-2 text-4xl leading-tight font-semibold sm:text-5xl">{w.how}</h2>
                  <p className="mt-3 text-lg opacity-80">{w.text}</p>
                  <div className="mt-auto pt-10">
                    {ready ? (
                      <a
                        href={w.href}
                        target="_blank"
                        rel="noreferrer"
                        className={
                          "inline-flex h-14 items-center gap-2 rounded-full px-7 text-lg font-semibold transition-colors " +
                          (i === 0 ? "bg-accent text-foreground hover:bg-accent/90" : "bg-primary text-primary-foreground hover:bg-primary/90")
                        }
                      >
                        {w.cta} <ArrowUpRight className="size-5" aria-hidden />
                      </a>
                    ) : (
                      <span
                        className={
                          "inline-flex h-14 items-center rounded-full px-7 text-lg font-semibold " +
                          (i === 0 ? "bg-white/15 text-white" : "bg-foreground/10 text-foreground")
                        }
                      >
                        Coming soon
                      </span>
                    )}
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </Container>

      <Container className="pb-24 sm:pb-32">
        <Link
          href="/partner#ministry"
          className="group flex flex-col gap-4 rounded-md bg-muted p-6 transition-colors duration-300 hover:bg-primary hover:text-primary-foreground sm:flex-row sm:items-center sm:justify-between sm:p-8"
        >
          <span>
            <span className="block text-2xl font-semibold">Give to a programme</span>
            <span className="mt-1 block text-muted-foreground transition-colors group-hover:text-white/75">
              Gara Innovation Hub, mentor training or a campaign. Talk to us.
            </span>
          </span>
          <span className="grid size-12 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground transition-colors group-hover:bg-accent group-hover:text-foreground">
            <ArrowRight className="size-5" aria-hidden />
          </span>
        </Link>
      </Container>
    </>
  );
}

const CSS = `
@keyframes gv-line { from { transform: translateY(110%); } to { transform: none; } }
@keyframes gv-rise { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: none; } }
@keyframes gv-card { from { opacity: 0; transform: translateY(-40px) rotate(calc(var(--r) * 4)); } to { opacity: 1; transform: rotate(var(--r)); } }
@keyframes gv-bob { 0%, 100% { translate: 0 0; } 50% { translate: 0 -5px; } }
@keyframes gv-mark { from { background-size: 0% 0.14em; } to { background-size: 100% 0.14em; } }
.gv-line { display: block; padding-bottom: 0.1em; margin-bottom: -0.1em; clip-path: inset(-0.6em -0.6em 0 -0.6em); }
.gv-line > span { display: block; }
.gv-card { transform: rotate(var(--r)); }
.gv-mark { background: linear-gradient(var(--accent), var(--accent)) no-repeat left 92% / 100% 0.14em; }
@media (prefers-reduced-motion: no-preference) {
  html[data-loaded] .gv-line > span { animation: gv-line 1s cubic-bezier(0.22, 1, 0.36, 1) both; animation-delay: calc(0.15s + var(--i, 0) * 0.12s); }
  html[data-loaded] .gv-rise { animation: gv-rise 0.8s cubic-bezier(0.22, 1, 0.36, 1) both; animation-delay: calc(0.3s + var(--i, 0) * 0.25s); }
  html[data-loaded] .gv-card {
    animation: gv-card 0.9s cubic-bezier(0.34, 1.56, 0.64, 1) both, gv-bob 4s ease-in-out infinite;
    animation-delay: calc(0.45s + var(--i) * 0.15s), calc(1.5s + var(--i) * 0.6s);
  }
  html[data-loaded] .gv-mark { animation: gv-mark 0.8s cubic-bezier(0.65, 0, 0.35, 1) 1.1s both; }
}
`;
