import Link from "next/link";
import { ArrowRight } from "iconoir-react";
import { Container } from "@/components/site/container";

const LINKS = [
  { label: "Home", href: "/" },
  { label: "Our work", href: "/our-work" },
  { label: "Products", href: "/products" },
  { label: "Resources", href: "/resources" },
  { label: "Partner with us", href: "/partner" },
];

/**
 * Page not found. A playful nod to Luke 15:4: ninety-nine dots in rows and
 * one gold dot that has wandered off and is gently looking around.
 */
export default function NotFound() {
  return (
    <Container className="grid grid-cols-1 items-center gap-14 py-16 sm:py-24 lg:grid-cols-12 lg:gap-10">
      <style>{CSS}</style>
      <div className="lg:col-span-6">
        <p className="nf-rise text-sm font-semibold tracking-[0.14em] text-primary/80 uppercase" style={{ "--i": 0 } as React.CSSProperties}>
          Page not found
        </p>
        <h1 className="mt-5 text-5xl leading-[1.02] font-medium sm:text-6xl xl:text-7xl">
          <span className="nf-line" style={{ "--i": 0 } as React.CSSProperties}>
            <span>This page</span>
          </span>
          <span className="nf-line text-primary" style={{ "--i": 1 } as React.CSSProperties}>
            <span>wandered off.</span>
          </span>
        </h1>
        <p className="nf-rise mt-6 text-lg text-muted-foreground" style={{ "--i": 1 } as React.CSSProperties}>
          We will help you find your way.
        </p>
        <ul className="nf-rise mt-9 flex flex-wrap gap-2.5" style={{ "--i": 2 } as React.CSSProperties}>
          {LINKS.map((l, i) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className={
                  "group inline-flex h-12 items-center gap-2 rounded-full px-5 font-semibold transition-colors " +
                  (i === 0 ? "bg-primary text-primary-foreground hover:bg-primary/90" : "bg-muted hover:bg-[#ececec]")
                }
              >
                {l.label}
                {i === 0 && <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />}
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <figure className="lg:col-span-6">
        <svg viewBox="0 0 460 300" className="w-full" role="img" aria-label="Ninety-nine dots in rows, and one gold dot that has wandered off">
          {Array.from({ length: 99 }, (_, k) => {
            const c = k % 11;
            const r = Math.floor(k / 11);
            return <circle key={k} cx={20 + c * 30} cy={30 + r * 30} r={7} className="nf-dot fill-primary/80" style={{ "--d": `${(c + r) * 0.03}s` } as React.CSSProperties} />;
          })}
          <circle cx={420} cy={150} r={9} className="nf-one fill-accent" />
          <circle cx={420} cy={150} r={18} className="nf-ring fill-none stroke-accent" strokeWidth={2} strokeDasharray="4 4" />
        </svg>
        <figcaption className="mt-4 text-sm text-muted-foreground">
          He leaves the ninety-nine to look for the one. <span className="font-semibold text-primary">Luke 15:4</span>
        </figcaption>
      </figure>
    </Container>
  );
}

const CSS = `
.nf-dot, .nf-one, .nf-ring { transform-box: fill-box; transform-origin: center; }
@keyframes nf-line { from { transform: translateY(110%); } to { transform: none; } }
@keyframes nf-rise { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: none; } }
@keyframes nf-in { from { opacity: 0; transform: scale(0); } to { opacity: 1; transform: none; } }
@keyframes nf-wander { 0%, 100% { translate: 0 0; } 25% { translate: -8px -10px; } 50% { translate: 4px -16px; } 75% { translate: 10px -4px; } }
@keyframes nf-pulse { 0% { transform: scale(0.8); opacity: 1; } 100% { transform: scale(1.6); opacity: 0; } }
.nf-line { display: block; padding-bottom: 0.1em; margin-bottom: -0.1em; clip-path: inset(-0.6em -0.6em 0 -0.6em); }
.nf-line > span { display: block; }
@media (prefers-reduced-motion: no-preference) {
  html[data-loaded] .nf-line > span { animation: nf-line 1s cubic-bezier(0.22, 1, 0.36, 1) both; animation-delay: calc(0.15s + var(--i, 0) * 0.12s); }
  html[data-loaded] .nf-rise { animation: nf-rise 0.8s cubic-bezier(0.22, 1, 0.36, 1) both; animation-delay: calc(0.3s + var(--i, 0) * 0.2s); }
  html[data-loaded] .nf-dot { animation: nf-in 500ms cubic-bezier(0.34, 1.56, 0.64, 1) both; animation-delay: calc(0.2s + var(--d)); }
  html[data-loaded] .nf-one { animation: nf-in 600ms cubic-bezier(0.34, 1.56, 0.64, 1) 1.1s both, nf-wander 6s ease-in-out 1.7s infinite; }
  html[data-loaded] .nf-ring { animation: nf-pulse 1.8s ease-out 1.7s infinite; }
}
`;
