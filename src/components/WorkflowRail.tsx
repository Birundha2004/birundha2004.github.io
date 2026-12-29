import { useEffect, useState, type CSSProperties } from "react";
import { useReducedMotion } from "motion/react";
import { architectureNodes } from "../data/content";

/** One enquiry travels the rail on load, then it rests. Each stop opens that stage of the demo. */
export default function WorkflowRail({ onSelect }: { onSelect: (stage: number) => void }) {
  const reduce = useReducedMotion();
  const last = architectureNodes.length - 1;
  const [at, setAt] = useState(0);

  useEffect(() => {
    if (reduce || at >= last) return;
    const t = window.setTimeout(() => setAt((i) => i + 1), at === 0 ? 900 : 550);
    return () => window.clearTimeout(t);
  }, [at, last, reduce]);

  const position = reduce ? last : at;

  return (
    <nav aria-label="Workflow stages" className="clear-both pt-12">
      <p className="text-sm text-muted">How I take an enquiry from message to reply. Select a stage to try it.</p>
      <ol className="rail mt-5" style={{ "--progress": position / last } as CSSProperties}>
        {architectureNodes.map((n, i) => (
          <li key={n.id}>
            <a
              href="#architecture"
              className="rail-stop"
              data-reached={i <= position}
              onClick={() => onSelect(i)}
              onPointerEnter={(e) => e.pointerType === "mouse" && setAt(i)}
            >
              <span className="rail-dot" aria-hidden />
              {n.short}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
