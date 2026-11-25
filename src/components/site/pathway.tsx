import { pathway } from "@/content/work";

/** The reports' four-step pathway, ending with the honest need: more mentors. */
export function Pathway() {
  return (
    <div>
      <ol className="grid grid-cols-1 gap-px overflow-hidden rounded-xl border bg-border sm:grid-cols-2 lg:grid-cols-4">
        {pathway.map((p, i) => (
          <li key={p.step} className="bg-card p-6">
            <span className="text-sm font-semibold text-primary/70">0{i + 1}</span>
            <h3 className="mt-2 text-lg font-semibold">{p.step}</h3>
            <p className="mt-2 text-[0.95rem] leading-relaxed text-muted-foreground">{p.text}</p>
          </li>
        ))}
      </ol>
      <p className="mt-6 rounded-lg border-l-4 border-accent bg-accent/10 px-5 py-4 text-[0.95rem] leading-relaxed">
        <strong className="font-semibold">Our biggest need:</strong> more people are asking for a mentor than we
        have trained mentors to walk with them.
      </p>
    </div>
  );
}
