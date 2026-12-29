import { useEffect, useRef, useState, type PointerEvent, type ReactElement } from "react";
import { Check, MapPin, RotateCcw, Rss, Send, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { newsSample } from "../data/content";
import { SITE, clampPoint, isOnSite, type Point } from "../lib/geofence";

function AttendanceDemo() {
  const start = { x: 14, y: 80 };
  const [at, setAt] = useState<Point>(start);
  const [result, setResult] = useState<"in" | "out" | null>(null);
  const map = useRef<HTMLDivElement>(null);
  const onSite = isOnSite(at);

  const go = (p: Point) => {
    setAt(clampPoint(p));
    setResult(null);
  };
  const fromPointer = (e: PointerEvent) => {
    const box = map.current!.getBoundingClientRect();
    go({ x: ((e.clientX - box.left) / box.width) * 100, y: ((e.clientY - box.top) / box.height) * 100 });
  };

  return (
    <div>
      <p className="text-sm text-muted">Drag the pin, or use the arrow keys, then check in.</p>
      <div
        ref={map}
        className="demo-map mt-3"
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          fromPointer(e);
        }}
        onPointerMove={(e) => e.buttons > 0 && fromPointer(e)}
      >
        <span
          className="demo-zone"
          data-inside={onSite}
          style={{ left: `${SITE.x}%`, top: `${SITE.y}%`, width: `${SITE.radius * 2}%` }}
        >
          Workplace
        </span>
        <button
          type="button"
          className="demo-pin"
          style={{ left: `${at.x}%`, top: `${at.y}%` }}
          aria-label={`Employee location, ${onSite ? "inside" : "outside"} the workplace. Use arrow keys to move.`}
          onKeyDown={(e) => {
            const step = { ArrowLeft: [-6, 0], ArrowRight: [6, 0], ArrowUp: [0, -6], ArrowDown: [0, 6] }[e.key];
            if (!step) return;
            e.preventDefault();
            go({ x: at.x + step[0], y: at.y + step[1] });
          }}
        >
          <MapPin size={30} aria-hidden />
        </button>
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-3">
        <button type="button" className="btn btn-primary !py-2" onClick={() => setResult(onSite ? "in" : "out")}>
          Check in
        </button>
        <p role="status" className={`text-sm ${result === "in" ? "text-cyan" : "text-muted"}`}>
          {result === "in"
            ? "Checked in. The sample attendance record is saved."
            : result === "out"
              ? "You're outside the workplace. Move the pin into the circle."
              : ""}
        </p>
      </div>
    </div>
  );
}

function NewsDemo() {
  const [step, setStep] = useState<"feed" | "draft" | "review" | "published" | "rejected">("feed");
  const [typed, setTyped] = useState(0);

  useEffect(() => {
    if (step !== "draft") return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || typed >= newsSample.draft.length) {
      setTyped(newsSample.draft.length);
      setStep("review");
      return;
    }
    const t = window.setTimeout(() => setTyped((n) => n + 2), 28);
    return () => window.clearTimeout(t);
  }, [step, typed]);

  const restart = () => {
    setTyped(0);
    setStep("feed");
  };
  const status = {
    feed: "A new headline is in the RSS feed.",
    draft: "The language model is drafting.",
    review: "The draft is in Telegram, waiting for you.",
    published: "Published, because you approved it.",
    rejected: "Discarded. Nothing was published.",
  }[step];

  return (
    <div>
      <p className="flex items-center gap-2 text-sm text-muted">
        <Rss size={15} className="shrink-0 text-violet" aria-hidden /> {newsSample.headline}
      </p>
      <div className="mt-3 min-h-32 rounded-xl border border-line bg-ink-950 p-4">
        {step === "feed" ? (
          <p className="text-muted">The draft appears here.</p>
        ) : (
          <p className={step === "rejected" ? "text-muted line-through" : ""} aria-hidden={step === "draft"}>
            {newsSample.draft.slice(0, typed)}
          </p>
        )}
      </div>
      <p role="status" className={`mt-3 text-sm ${step === "published" ? "text-cyan" : "text-muted"}`}>
        {status}
      </p>
      <div className="mt-3 flex min-h-11 flex-wrap gap-2">
        {step === "feed" && (
          <button type="button" className="btn btn-primary !py-2" onClick={() => setStep("draft")}>
            <Send size={16} aria-hidden /> Write the draft
          </button>
        )}
        {step === "review" && (
          <>
            <button type="button" className="btn btn-primary !py-2" onClick={() => setStep("published")}>
              <Check size={16} aria-hidden /> Approve
            </button>
            <button type="button" className="btn btn-ghost !py-2" onClick={() => setStep("rejected")}>
              <X size={16} aria-hidden /> Reject
            </button>
          </>
        )}
        {(step === "published" || step === "rejected") && (
          <button type="button" className="btn btn-ghost !py-2" onClick={restart}>
            <RotateCcw size={16} aria-hidden /> Start again
          </button>
        )}
      </div>
    </div>
  );
}

const demos: Record<string, () => ReactElement> = { geoattendance: AttendanceDemo, "news-automation": NewsDemo };

export default function ProjectDemo({ id }: { id: string }) {
  const [open, setOpen] = useState(false);
  const Demo = demos[id];
  if (!Demo) return null;
  return (
    <div className="mt-4">
      <button
        type="button"
        className="btn btn-ghost !py-2"
        aria-expanded={open}
        aria-controls={`demo-${id}`}
        onClick={() => setOpen((o) => !o)}
      >
        {open ? "Close mini demo" : "Try a mini demo"}
      </button>
      <div id={`demo-${id}`}>
        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="overflow-hidden"
            >
              <div className="p-1 pt-4">
                <Demo />
                <p className="mt-3 text-sm text-muted">Simplified illustration with made-up data, not the real app.</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
