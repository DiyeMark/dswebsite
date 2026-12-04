import { ArrowDown } from "iconoir-react";
import { partnerIntro } from "@/content/partner";
import { HarvestField } from "./harvest-field";
import { Container } from "./container";

/**
 * Partner hero: the verse on the left, the verse drawn on the right (a
 * harvest field with few workers and one open place). Not a full-screen
 * photo: the form is the point of this page, and it starts just below.
 */
export function PartnerHero() {
  return (
    <section className="overflow-hidden">
      <style>{CSS}</style>
      <Container className="grid grid-cols-1 items-center gap-12 pt-10 pb-16 sm:pt-16 lg:grid-cols-12 lg:gap-10 lg:pb-24">
        <div className="lg:col-span-7">
          <p className="pt-rise text-sm font-semibold tracking-[0.14em] text-primary/80 uppercase" style={{ "--i": 0 } as React.CSSProperties}>
            Partner with us
          </p>
          <h1 className="mt-5 text-[2.6rem] leading-[1.04] font-medium sm:text-6xl lg:text-[3.1rem] lg:whitespace-nowrap xl:text-[3.5rem] 2xl:text-7xl">
            <span className="pt-line" style={{ "--i": 0 } as React.CSSProperties}>
              <span>The harvest is plentiful</span>
            </span>
            <span className="pt-line text-primary" style={{ "--i": 1 } as React.CSSProperties}>
              <span>
                but the workers are <span className="pt-few">few.</span>
              </span>
            </span>
          </h1>
          <p className="pt-rise mt-6 text-sm font-semibold tracking-[0.14em] text-primary uppercase" style={{ "--i": 1 } as React.CSSProperties}>
            {partnerIntro.reference}
          </p>
          <a
            href="#choose"
            className="pt-rise group mt-10 inline-flex h-12 items-center gap-2 rounded-full bg-primary pr-5 pl-6 font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
            style={{ "--i": 2 } as React.CSSProperties}
          >
            Become one of them
            <ArrowDown className="size-4 transition-transform duration-300 group-hover:translate-y-0.5" aria-hidden />
          </a>
        </div>

        <div className="lg:col-span-5">
          <HarvestField />
        </div>
      </Container>
    </section>
  );
}

/* Motion runs after the site loader and on every visit within the site. */
const CSS = `
@keyframes pt-line { from { transform: translateY(110%); } to { transform: none; } }
@keyframes pt-rise { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: none; } }
@keyframes pt-few { 0%, 100% { background-size: 100% 0.12em; } 50% { background-size: 100% 0.32em; } }
.pt-line { display: block; padding-bottom: 0.1em; margin-bottom: -0.1em; clip-path: inset(-0.6em -0.6em 0 -0.6em); }
.pt-line > span { display: block; }
.pt-few {
  background: linear-gradient(var(--accent), var(--accent)) no-repeat left 92% / 100% 0.12em;
  padding: 0 0.04em;
}
@media (prefers-reduced-motion: no-preference) {
  html[data-loaded] .pt-line > span { animation: pt-line 1s cubic-bezier(0.22, 1, 0.36, 1) both; animation-delay: calc(0.15s + var(--i, 0) * 0.12s); }
  html[data-loaded] .pt-rise { animation: pt-rise 0.8s cubic-bezier(0.22, 1, 0.36, 1) both; animation-delay: calc(0.3s + var(--i, 0) * 0.25s); }
  html[data-loaded] .pt-few { animation: pt-few 2.4s ease-in-out 1.6s infinite; }
}
`;
