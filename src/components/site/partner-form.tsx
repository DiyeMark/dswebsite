"use client";

import { useEffect, useRef, useState, type ComponentType, type SVGProps } from "react";
import Link from "next/link";
import { ArrowRight, ChatLines, Church, Code, Globe } from "iconoir-react";
import { Button } from "@/components/ui/button";
import { Input, Label, Textarea } from "@/components/ui/form";
import { Listbox } from "@/components/ui/listbox";
import { cn } from "@/lib/utils";
import { segments, type SegmentId } from "@/content/partner";

type Status = { state: "idle" | "sending" | "sent" | "error"; message?: string };

const icons: Record<SegmentId, ComponentType<SVGProps<SVGSVGElement>>> = {
  ministry: Globe,
  church: Church,
  gara: Code,
  mentor: ChatLines,
};

/**
 * Partner with us, one step at a time.
 * Step 1 shows only the four ways, each saying who it is for and what you
 * would do; nothing is chosen until the visitor picks one. Once chosen, step 1
 * folds into a single line ("Churches · Change") and step 2, the short form,
 * appears below it. /partner#church etc. arrives with that way already chosen.
 */
export function PartnerForm() {
  const [segmentId, setSegmentId] = useState<SegmentId | null>(null);
  const [status, setStatus] = useState<Status>({ state: "idle" });
  const segment = segments.find((s) => s.id === segmentId) ?? null;
  const step2 = useRef<HTMLDivElement>(null);
  const firstField = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const pick = () => {
      const id = window.location.hash.slice(1) as SegmentId;
      if (segments.some((s) => s.id === id)) setSegmentId(id);
    };
    pick();
    window.addEventListener("hashchange", pick);
    return () => window.removeEventListener("hashchange", pick);
  }, []);

  const choose = (id: SegmentId) => {
    setSegmentId(id);
    setStatus({ state: "idle" });
    // bring step 2 into view and put the cursor in the first field
    requestAnimationFrame(() => {
      step2.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      setTimeout(() => firstField.current?.focus({ preventScroll: true }), 450);
    });
  };

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!segment) return;
    setStatus({ state: "sending" });
    const data = Object.fromEntries(new FormData(e.currentTarget).entries());
    try {
      const res = await fetch("/api/partner", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, segment: segment.id }),
      });
      const json = (await res.json()) as { ok: boolean; error?: string };
      if (!res.ok || !json.ok) throw new Error(json.error ?? "Something went wrong.");
      setStatus({ state: "sent" });
    } catch (err) {
      setStatus({ state: "error", message: err instanceof Error ? err.message : "Something went wrong." });
    }
  }

  return (
    <div id="choose" className="mx-auto max-w-5xl scroll-mt-28">
      <style>{CSS}</style>
      {/* link targets for /partner#ministry, #church, #gara and #mentor (the way is chosen from the hash) */}
      {segments.map((s) => (
        <span key={s.id} id={s.id} className="block scroll-mt-28" />
      ))}

      {/* Step 1 */}
      <StepHead
        n={1}
        done={!!segment}
        title="Choose how you would like to help"
        text="Four ways to partner. Pick the one that sounds most like you."
      />

      {segment ? (
        // folded: the choice in one line, with a way back
        <div className="pf-in mt-6 flex items-center justify-between gap-4 rounded-md bg-muted py-4 pr-4 pl-5 sm:ml-14">
          <span className="flex items-center gap-3">
            {(() => {
              const Icon = icons[segment.id];
              return <Icon className="size-6 text-primary" aria-hidden />;
            })()}
            <span className="text-lg font-semibold">{segment.title}</span>
          </span>
          <button
            type="button"
            onClick={() => setSegmentId(null)}
            className="rounded-full px-4 py-2 text-sm font-semibold text-primary transition-colors hover:bg-white"
          >
            Change
          </button>
        </div>
      ) : (
        <fieldset className="mt-6 sm:ml-14">
          <legend className="sr-only">Choose how you would like to help</legend>
          <div className="grid grid-cols-1 overflow-hidden rounded-md bg-muted sm:grid-cols-2">
            {segments.map((s, i) => {
              const Icon = icons[s.id];
              return (
                <label
                  key={s.id}
                  className={cn(
                    "pf-in group flex cursor-pointer flex-col p-7 transition-colors duration-300 hover:bg-primary hover:text-primary-foreground has-[:focus-visible]:bg-primary has-[:focus-visible]:text-primary-foreground sm:p-8",
                    i > 0 && "border-t border-foreground/10",
                    i === 1 && "sm:border-t-0 sm:border-l",
                    i === 3 && "sm:border-l",
                  )}
                  style={{ animationDelay: `${i * 70}ms` }}
                >
                  <input type="radio" name="segment-choice" value={s.id} onChange={() => choose(s.id)} className="sr-only" />
                  <Icon className="size-8 text-primary transition-colors duration-300 group-hover:text-accent group-has-[:focus-visible]:text-accent" aria-hidden />
                  <span className="mt-6 text-2xl leading-tight font-semibold">{s.title}</span>
                  <span className="mt-3 text-[0.95rem] leading-relaxed text-muted-foreground transition-colors duration-300 group-hover:text-white/80 group-has-[:focus-visible]:text-white/80">
                    <span className="font-semibold text-foreground transition-colors duration-300 group-hover:text-white group-has-[:focus-visible]:text-white">For </span>
                    {s.forWho.charAt(0).toLowerCase() + s.forWho.slice(1)}.
                  </span>
                  <span className="mt-1 text-[0.95rem] leading-relaxed text-muted-foreground transition-colors duration-300 group-hover:text-white/80 group-has-[:focus-visible]:text-white/80">
                    {s.what}
                  </span>
                  <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-primary transition-colors duration-300 group-hover:text-accent group-has-[:focus-visible]:text-accent">
                    Choose <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
                  </span>
                </label>
              );
            })}
          </div>
        </fieldset>
      )}

      {/* Step 2: only once a way is chosen */}
      <div ref={step2} className="mt-14 scroll-mt-28 sm:mt-16">
        <StepHead
          n={2}
          done={status.state === "sent"}
          muted={!segment}
          title="Tell us about you"
          text={segment ? `It goes to our ${segment.routedTo} team. We reply ${segment.responseTime}.` : "Choose a way above first."}
        />

        {segment &&
          (status.state === "sent" ? (
            <div role="status" className="pf-in mt-6 rounded-md bg-muted p-8 sm:ml-14 sm:p-10">
              <span className="pf-check grid size-14 place-items-center rounded-full bg-accent">
                <svg viewBox="0 0 24 24" className="size-7" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  <path d="M5 12.5l4.5 4.5L19 7.5" />
                </svg>
              </span>
              <h2 className="mt-6 text-3xl font-semibold sm:text-4xl">One more worker for the harvest.</h2>
              <p className="mt-3 text-lg text-muted-foreground">
                Thank you. Our {segment.routedTo} team will reply {segment.responseTime}.
              </p>
            </div>
          ) : (
            <form key={segment.id} onSubmit={onSubmit} className="pf-in relative mt-6 rounded-md bg-muted p-6 sm:ml-14 sm:p-8">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <Label htmlFor="name">Your name</Label>
                  <Input ref={firstField} id="name" name="name" required autoComplete="name" />
                </div>
                <div>
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" name="email" type="email" required autoComplete="email" />
                </div>
                <div className="sm:col-span-2">
                  <Listbox id="interest" name="interest" label={segment.interestLabel} options={segment.interests} placeholder="Choose one (optional)" />
                </div>
                <div className="sm:col-span-2">
                  <Label htmlFor="message">Message</Label>
                  <Textarea id="message" name="message" required placeholder="A sentence or two is enough." />
                </div>
                <div>
                  <Label htmlFor="organisation">Church or organisation (optional)</Label>
                  <Input id="organisation" name="organisation" autoComplete="organization" />
                </div>
                <div>
                  <Label htmlFor="phone">Phone or Telegram (optional)</Label>
                  <Input id="phone" name="phone" type="tel" autoComplete="tel" />
                </div>
              </div>

              {/* Honeypot: hidden from people, tempting to bots. */}
              <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
                <label htmlFor="website">Website</label>
                <input id="website" name="website" tabIndex={-1} autoComplete="off" />
              </div>

              <label className="mt-5 flex items-start gap-3 text-sm text-muted-foreground">
                <input type="checkbox" name="consent" required className="mt-0.5 size-4 accent-[var(--primary)]" />
                <span>DS Ethiopia may contact me about this.</span>
              </label>

              {status.state === "error" && (
                <p role="alert" className="mt-4 text-sm text-destructive">
                  {status.message}
                </p>
              )}

              <Button type="submit" size="lg" className="mt-7" disabled={status.state === "sending"}>
                {status.state === "sending" ? "Sending…" : "Send"}
              </Button>
            </form>
          ))}

        <p className="mt-8 text-sm text-muted-foreground sm:ml-14">
          Prefer to give?{" "}
          <Link href="/give" className="inline-flex items-center gap-1 font-medium text-primary hover:underline">
            Give <ArrowRight className="size-3.5" aria-hidden />
          </Link>
        </p>
      </div>
    </div>
  );
}

/** A numbered step: navy number (gold tick once done), a clear title and one line. */
function StepHead({ n, title, text, done = false, muted = false }: { n: number; title: string; text: string; done?: boolean; muted?: boolean }) {
  return (
    <div className={cn("flex items-start gap-4 transition-opacity duration-300", muted && "opacity-45")}>
      <span
        className={cn(
          "grid size-10 shrink-0 place-items-center rounded-full text-base font-semibold tabular-nums transition-colors duration-300",
          done ? "bg-accent text-foreground" : "bg-primary text-primary-foreground",
        )}
      >
        {done ? "✓" : n}
      </span>
      <span>
        <span className="block text-sm font-semibold tracking-[0.14em] text-primary/80 uppercase">Step {n} of 2</span>
        <span className="mt-1 block text-2xl leading-tight font-semibold sm:text-3xl">{title}</span>
        <span className="mt-1.5 block text-[0.95rem] text-muted-foreground">{text}</span>
      </span>
    </div>
  );
}

const CSS = `
@keyframes pf-in { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: none; } }
@keyframes pf-draw { from { stroke-dashoffset: 60; } to { stroke-dashoffset: 0; } }
@keyframes pf-pop { 0% { transform: scale(0.5); opacity: 0; } 70% { transform: scale(1.1); opacity: 1; } 100% { transform: scale(1); } }
@media (prefers-reduced-motion: no-preference) {
  .pf-in { animation: pf-in 500ms cubic-bezier(0.22, 1, 0.36, 1) both; }
  .pf-check { animation: pf-pop 600ms cubic-bezier(0.34, 1.56, 0.64, 1) both; }
  .pf-check path { stroke-dasharray: 60; animation: pf-draw 700ms ease 300ms both; }
}
`;
