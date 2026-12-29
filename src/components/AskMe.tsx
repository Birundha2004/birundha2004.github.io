import { useEffect, useRef, useState, type FormEvent } from "react";
import { MessageCircle, Send, X } from "lucide-react";
import { answerQuestion, suggestedQuestions, type Answer } from "../lib/answer";

interface Entry {
  question: string;
  answer: Answer;
}

export default function AskMe({
  open,
  setOpen,
  onOpenProject,
}: {
  open: boolean;
  setOpen: (v: boolean) => void;
  onOpenProject: () => void;
}) {
  const [entries, setEntries] = useState<Entry[]>([]);
  const [text, setText] = useState("");
  const input = useRef<HTMLInputElement>(null);
  const log = useRef<HTMLDivElement>(null);
  const opener = useRef<HTMLElement | null>(null);

  // The hero has its own button, so the floating one appears once the hero is out of the way.
  const [pastHero, setPastHero] = useState(false);
  useEffect(() => {
    const onScroll = () => setPastHero(window.scrollY > window.innerHeight * 0.7);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    opener.current = document.activeElement as HTMLElement | null;
    input.current?.focus({ preventScroll: true });
  }, [open]);

  useEffect(() => {
    // Bring the newest question to the top so long answers read from their start.
    const last = log.current?.querySelector<HTMLElement>("[data-entry]:last-of-type");
    if (last && log.current) log.current.scrollTop = last.offsetTop - 16;
  }, [entries]);

  const close = () => {
    setOpen(false);
    const target = opener.current?.isConnected && opener.current !== document.body ? opener.current : null;
    window.setTimeout(() => (target ?? document.getElementById("ask-open"))?.focus({ preventScroll: true }));
  };

  const ask = (question: string) => {
    const q = question.trim();
    if (!q) return;
    setEntries((e) => [...e, { question: q, answer: answerQuestion(q) }]);
    setText("");
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    ask(text);
  };

  if (!open) {
    if (!pastHero) return null;
    return (
      <button
        id="ask-open"
        type="button"
        aria-label="Ask about me"
        className="btn btn-primary fixed bottom-4 right-4 z-40 !p-3.5 shadow-lg sm:!px-5 sm:!py-3"
        onClick={() => setOpen(true)}
      >
        <MessageCircle size={20} aria-hidden /> <span className="hidden sm:inline">Ask about me</span>
      </button>
    );
  }

  return (
    <section
      aria-label="Ask about Birundha"
      onKeyDown={(e) => e.key === "Escape" && close()}
      className="fixed inset-x-3 bottom-3 z-40 flex max-h-[min(34rem,calc(100dvh-5.5rem))] flex-col rounded-2xl border border-line bg-ink-900 shadow-2xl sm:left-auto sm:right-4 sm:w-96"
    >
      <div className="flex items-start justify-between gap-3 border-b border-line p-4">
        <div>
          <h2 className="font-display text-lg font-semibold">Ask about me</h2>
          <p className="text-sm text-muted">Automatic answers, taken only from this page.</p>
        </div>
        <button type="button" className="rounded-lg border border-line p-2" aria-label="Close" onClick={close}>
          <X size={18} aria-hidden />
        </button>
      </div>

      <div ref={log} role="log" className="relative min-h-24 flex-1 space-y-5 overflow-y-auto p-4">
        {entries.length === 0 && <p className="text-muted">Pick a question or type your own.</p>}
        {entries.map((e, i) => (
          <div key={i} data-entry>
            <p className="ml-auto w-fit max-w-[85%] break-words rounded-xl bg-ink-700 px-3 py-2">{e.question}</p>
            <p className="mt-3 break-words text-muted">{e.answer.text}</p>
            {e.answer.link && (
              <a
                href={e.answer.link.href}
                className="mt-2 inline-block text-cyan underline"
                onClick={() => {
                  if (e.answer.link?.href.startsWith("#project-")) onOpenProject();
                  if (window.innerWidth < 640) setOpen(false);
                }}
              >
                {e.answer.link.label}
              </a>
            )}
          </div>
        ))}
      </div>

      <div className="border-t border-line p-4">
        <ul className="mb-3 flex flex-wrap gap-2" aria-label="Suggested questions">
          {suggestedQuestions
            .filter((q) => !entries.some((e) => e.question === q))
            .map((q) => (
              <li key={q}>
                <button type="button" className="chip chip-button !font-sans" onClick={() => { ask(q); input.current?.focus(); }}>
                  {q}
                </button>
              </li>
            ))}
        </ul>
        <form onSubmit={submit} className="flex gap-2">
          <label className="min-w-0 flex-1">
            <span className="sr-only">Your question</span>
            <input
              ref={input}
              value={text}
              maxLength={200}
              onChange={(e) => setText(e.target.value)}
              placeholder="Type a question"
              className="w-full rounded-lg border border-line bg-ink-950 px-3 py-2.5 placeholder:text-muted"
            />
          </label>
          <button type="submit" className="btn btn-primary !px-3 !py-2" aria-label="Send question">
            <Send size={18} aria-hidden />
          </button>
        </form>
      </div>
    </section>
  );
}
