"use client";

import { useState } from "react";
import {
  Bold,
  Check,
  Heading2,
  Italic,
  Link2,
  List,
  Quote,
  Send,
  Sparkles,
  X,
} from "lucide-react";
import type { Doc, DocSuggestion } from "@/lib/data";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Badge, Card } from "@/components/ui/primitives";

type Decision = "accepted" | "dismissed";
type Part = string | { s: string };
type Block = { kind: "p" | "h2"; parts: Part[] };

/** Demo article body. Parts marked `{ s }` are linked to a suggestion in the side panel. */
const body: Block[] = [
  {
    kind: "p",
    parts: [
      "The problem is rarely a shortage of ideas. It’s that ",
      { s: "s1" },
      ". Fixing that takes structure, not willpower.",
    ],
  },
  { kind: "h2", parts: [{ s: "s2" }] },
  {
    kind: "p",
    parts: [
      "Block out the first Monday of each month to map themes, launches and seasonal moments. ",
      { s: "s3" },
      " Once the themes are set, assigning individual pieces takes minutes.",
    ],
  },
  { kind: "h2", parts: ["Stop writing every post from scratch"] },
  {
    kind: "p",
    parts: [
      "If your team rewrites the same intro for every channel, ",
      { s: "s4" },
      " Draft one long piece, then let each format borrow from it.",
    ],
  },
];

const toolbar = [
  { icon: Heading2, label: "Heading" },
  { icon: Bold, label: "Bold" },
  { icon: Italic, label: "Italic" },
  { icon: List, label: "Bulleted list" },
  { icon: Quote, label: "Quote" },
  { icon: Link2, label: "Insert link" },
];

const kindTone = { Clarity: "brand", Tone: "neutral", SEO: "success", Source: "danger" } as const;

export function DocumentEditor({ doc, suggestions }: { doc: Doc; suggestions: DocSuggestion[] }) {
  const [decisions, setDecisions] = useState<Record<string, Decision>>({});
  const [focused, setFocused] = useState<string | null>(null);
  const [prompt, setPrompt] = useState("");
  const [reply, setReply] = useState<string | null>(null);

  const byId = Object.fromEntries(suggestions.map((s) => [s.id, s]));
  const pending = suggestions.filter((s) => !decisions[s.id]);
  const accepted = suggestions.filter((s) => decisions[s.id] === "accepted").length;
  const voiceMatch = Math.min(99, 84 + accepted * 3);

  function decide(id: string, decision: Decision) {
    setDecisions((d) => ({ ...d, [id]: decision }));
    setFocused(null);
  }

  function renderPart(part: Part, key: number) {
    if (typeof part === "string") return <span key={key}>{part}</span>;
    const s = byId[part.s];
    if (!s) return null;
    const decision = decisions[s.id];
    if (decision === "accepted") {
      return (
        <span key={key} className="rounded bg-success/10 px-0.5">
          {s.suggestion}
        </span>
      );
    }
    if (decision === "dismissed") return <span key={key}>{s.original}</span>;
    return (
      <button
        key={key}
        type="button"
        onClick={() => setFocused(s.id)}
        aria-label={`${s.kind} suggestion for “${s.original}”`}
        className={cn(
          "inline rounded px-0.5 text-left underline decoration-2 underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
          s.kind === "Source" ? "decoration-danger" : "decoration-brand",
          focused === s.id && "bg-brand-soft",
        )}
      >
        {s.original}
      </button>
    );
  }

  function handleAsk(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!prompt.trim()) return;
    // TODO: send the prompt and the document text to your AI provider.
    setReply(
      `Here’s a punchier intro for “${doc.title}”: Most content calendars don’t fail for lack of ideas. They fail in week three.`,
    );
    setPrompt("");
  }

  return (
    <div className="grid gap-4 xl:grid-cols-[1fr_22rem]">
      <Card className="min-w-0">
        <div
          role="toolbar"
          aria-label="Formatting"
          className="flex items-center gap-1 relative overflow-x-auto border-b border-border px-3 py-2"
        >
          {toolbar.map((t) => (
            <button
              key={t.label}
              type="button"
              aria-label={t.label}
              title={t.label}
              className="shrink-0 rounded-md p-2 text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <t.icon className="size-4" aria-hidden="true" />
            </button>
          ))}
          <span className="ml-auto shrink-0 pl-2 text-xs text-muted-foreground">
            {doc.words.toLocaleString()} words · Saved
          </span>
        </div>
        <article className="mx-auto max-w-2xl px-5 py-8 sm:px-10 sm:py-12">
          <h1 className="font-serif text-3xl leading-tight tracking-tight sm:text-4xl">{doc.title}</h1>
          <p className="mt-3 text-sm text-muted-foreground">
            By {doc.author} · {doc.type}
          </p>
          <p className="mt-8 text-lg leading-relaxed">{doc.excerpt}</p>
          {body.map((block, i) =>
            block.kind === "h2" ? (
              <h2 key={i} className="mt-10 font-serif text-2xl tracking-tight">
                {block.parts.map(renderPart)}
              </h2>
            ) : (
              <p key={i} className="mt-4 leading-relaxed text-foreground/90">
                {block.parts.map(renderPart)}
              </p>
            ),
          )}
        </article>
      </Card>

      <aside aria-label="Quill suggestions" className="space-y-4">
        <Card className="p-5">
          <div className="grid grid-cols-2 gap-3 text-center">
            <div className="rounded-lg bg-brand-soft p-3">
              <p className="font-serif text-3xl text-brand">{voiceMatch}%</p>
              <p className="text-xs text-muted-foreground">Voice match</p>
            </div>
            <div className="rounded-lg bg-muted p-3">
              <p className="font-serif text-3xl">{doc.seo ?? "—"}</p>
              <p className="text-xs text-muted-foreground">SEO score</p>
            </div>
          </div>
        </Card>

        <Card className="p-5">
          <div className="flex items-center justify-between">
            <h2 className="flex items-center gap-1.5 font-semibold">
              <Sparkles className="size-4 text-brand" aria-hidden="true" /> Suggestions
            </h2>
            <span className="text-sm text-muted-foreground" aria-live="polite">
              {pending.length} open
            </span>
          </div>
          {pending.length === 0 ? (
            <p className="mt-4 rounded-lg border border-dashed border-border p-4 text-center text-sm text-muted-foreground">
              All caught up. This draft is ready for review.
            </p>
          ) : (
            <ul className="mt-4 space-y-3">
              {pending.map((s) => (
                <li
                  key={s.id}
                  className={cn(
                    "rounded-lg border p-3 transition-colors",
                    focused === s.id ? "border-brand bg-brand-soft/50" : "border-border",
                  )}
                >
                  <Badge tone={kindTone[s.kind]}>{s.kind}</Badge>
                  <p className="mt-2 text-sm text-muted-foreground line-through">{s.original}</p>
                  <p className="mt-1 text-sm font-medium">{s.suggestion}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{s.reason}</p>
                  <div className="mt-3 flex gap-2">
                    <Button size="sm" onClick={() => decide(s.id, "accepted")}>
                      <Check className="size-3.5" aria-hidden="true" /> Accept
                    </Button>
                    <Button size="sm" variant="ghost" onClick={() => decide(s.id, "dismissed")}>
                      <X className="size-3.5" aria-hidden="true" /> Dismiss
                    </Button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </Card>

        <Card className="p-5">
          <h2 className="font-semibold">Ask Quill</h2>
          <form onSubmit={handleAsk} className="mt-3 flex gap-2">
            <label htmlFor="ask-quill" className="sr-only">
              Ask Quill to rewrite or expand
            </label>
            <input
              id="ask-quill"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Make the intro punchier…"
              className="h-9 min-w-0 flex-1 rounded-lg border border-border bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
            />
            <Button type="submit" size="sm" className="h-9" aria-label="Send">
              <Send className="size-4" aria-hidden="true" />
            </Button>
          </form>
          {reply && (
            <p className="mt-3 rounded-lg bg-muted p-3 text-sm" aria-live="polite">
              {reply}
            </p>
          )}
        </Card>
      </aside>
    </div>
  );
}
