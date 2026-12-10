"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/form";
import { Listbox } from "@/components/ui/listbox";
import { segments, type SegmentId } from "@/content/partner";

type Status = { state: "idle" | "sending" | "sent" | "error"; message?: string };

/** the ways to partner, as the visitor picks them; "Something else" goes to the default inbox */
const PARTNER_WAYS = [...segments.map((s) => s.title), "Something else"] as const;

/**
 * Partner with us, the simple form: name, email, phone and how they would
 * like to partner, then a thank-you. Sent to /api/partner as form "simple".
 * /partner#church (and #ministry, #gara, #mentor) arrives with that way chosen.
 * The longer two-step form is kept at /partner/old (PartnerForm).
 */
export function PartnerSimpleForm() {
  const [status, setStatus] = useState<Status>({ state: "idle" });
  const [way, setWay] = useState("");
  const [name, setName] = useState("");

  useEffect(() => {
    const pick = () => {
      const s = segments.find((x) => x.id === (window.location.hash.slice(1) as SegmentId));
      if (s) setWay(s.title);
    };
    pick();
    window.addEventListener("hashchange", pick);
    return () => window.removeEventListener("hashchange", pick);
  }, []);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget).entries()) as Record<string, string>;
    if (!data.way) {
      setStatus({ state: "error", message: "Please choose how you would like to partner." });
      return;
    }
    setStatus({ state: "sending" });
    try {
      const res = await fetch("/api/partner", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, form: "simple" }),
      });
      const json = (await res.json()) as { ok: boolean; error?: string };
      if (!res.ok || !json.ok) throw new Error(json.error ?? "Something went wrong.");
      setName(data.name?.split(" ")[0] ?? "");
      setStatus({ state: "sent" });
    } catch (err) {
      setStatus({ state: "error", message: err instanceof Error ? err.message : "Something went wrong." });
    }
  }

  return (
    <div id="choose" className="mx-auto max-w-3xl scroll-mt-28">
      <style>{CSS}</style>
      {/* link targets for /partner#ministry, #church, #gara and #mentor */}
      {segments.map((s) => (
        <span key={s.id} id={s.id} className="block scroll-mt-28" />
      ))}

      {status.state === "sent" ? (
        <div role="status" className="ps-in rounded-md bg-muted p-8 text-center sm:p-12">
          <span className="ps-check mx-auto grid size-16 place-items-center rounded-full bg-accent">
            <svg viewBox="0 0 24 24" className="size-8" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d="M5 12.5l4.5 4.5L19 7.5" />
            </svg>
          </span>
          <h2 className="mt-6 text-3xl font-semibold sm:text-4xl">{name ? `Thank you, ${name}.` : "Thank you."}</h2>
          <p className="mt-3 text-lg text-muted-foreground">One more worker for the harvest. We will get back to you within a week.</p>
        </div>
      ) : (
        <form onSubmit={onSubmit} className="ps-in relative rounded-md bg-muted p-6 sm:p-10">
          <h2 className="text-2xl font-semibold sm:text-3xl">Partner with us</h2>
          <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <Label htmlFor="name">Your name</Label>
              <Input id="name" name="name" required autoComplete="name" />
            </div>
            <div>
              <Label htmlFor="email">Email</Label>
              <Input id="email" name="email" type="email" required autoComplete="email" />
            </div>
            <div>
              <Label htmlFor="phone">Phone number</Label>
              <Input id="phone" name="phone" type="tel" required autoComplete="tel" />
            </div>
            <div>
              {/* remounts when a link like /partner#church picks the way */}
              <Listbox key={way} id="way" name="way" label="How would you like to partner?" options={PARTNER_WAYS} defaultValue={way || undefined} placeholder="Choose one" />
            </div>
          </div>

          {/* Honeypot: hidden from people, tempting to bots. */}
          <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
            <label htmlFor="website">Website</label>
            <input id="website" name="website" tabIndex={-1} autoComplete="off" />
          </div>

          {status.state === "error" && (
            <p role="alert" className="mt-5 text-sm text-destructive">
              {status.message}
            </p>
          )}

          <Button type="submit" size="lg" className="mt-7" disabled={status.state === "sending"}>
            {status.state === "sending" ? "Sending…" : "Send"}
          </Button>
        </form>
      )}
    </div>
  );
}

const CSS = `
@keyframes ps-in { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: none; } }
@keyframes ps-pop { 0% { transform: scale(0); } 70% { transform: scale(1.12); } 100% { transform: scale(1); } }
@media (prefers-reduced-motion: no-preference) {
  .ps-in { animation: ps-in 500ms cubic-bezier(0.22, 1, 0.36, 1) both; }
  .ps-check { animation: ps-pop 600ms cubic-bezier(0.34, 1.56, 0.64, 1) 150ms both; }
}
`;
