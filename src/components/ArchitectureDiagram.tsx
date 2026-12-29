import { useEffect, useReducer, useState } from "react";
import { Check, Pause, Play, RotateCcw, Undo2 } from "lucide-react";
import { architectureNodes, scenarios } from "../data/content";
import { APPROVAL, OUTPUT, initialWorkflow, workflowReducer } from "../lib/workflow";
import { motion } from "motion/react";
import Reveal from "./Reveal";

export interface StageRequest {
  stage: number;
  key: number;
}

export default function ArchitectureDiagram({ request }: { request: StageRequest | null }) {
  const [state, dispatch] = useReducer(workflowReducer, initialWorkflow);
  const [scenarioId, setScenarioId] = useState(scenarios[0].id);
  const { stage, running, approved, revisions } = state;
  const node = architectureNodes[stage];
  const scenario = scenarios.find((s) => s.id === scenarioId) ?? scenarios[0];
  const waiting = stage === APPROVAL && !approved;
  const draft = scenario.drafts[Math.min(revisions, scenario.drafts.length - 1)];

  useEffect(() => {
    if (request) dispatch({ type: "select", stage: request.stage });
  }, [request]);

  useEffect(() => {
    if (!running || waiting) return;
    const t = window.setTimeout(() => dispatch({ type: "tick" }), 1800);
    return () => window.clearTimeout(t);
  }, [running, waiting, stage]);

  const select = (i: number) => dispatch({ type: "select", stage: i });
  const onKey = (key: string) => {
    const count = architectureNodes.length;
    const next =
      key === "ArrowRight" || key === "ArrowDown" ? (stage + 1) % count
      : key === "ArrowLeft" || key === "ArrowUp" ? (stage - 1 + count) % count
      : key === "Home" ? 0
      : key === "End" ? OUTPUT
      : null;
    if (next === null) return false;
    select(next);
    document.getElementById(`arch-tab-${architectureNodes[next].id}`)?.focus();
    return true;
  };

  const step =
    stage === OUTPUT && !approved
      ? "Nothing has been sent yet. The draft needs your approval first."
      : waiting && revisions > 0
        ? "The assistant has rewritten the draft. It needs your approval again."
        : scenario.steps[stage];

  return (
    <section id="architecture" className="mx-auto max-w-6xl px-5 py-16">
      <Reveal>
        <h2 className="section-title">Try the workflow</h2>
        <p className="mt-3 max-w-2xl text-muted">
          Run a sample enquiry. You are the staff member: nothing goes out until you approve the
          draft. This is a simplified illustration with made-up data, not a live system.
        </p>
      </Reveal>

      <div className="mt-6 flex flex-wrap items-center gap-2" role="group" aria-label="Sample enquiry">
        {scenarios.map((s) => (
          <button
            key={s.id}
            type="button"
            aria-pressed={s.id === scenarioId}
            onClick={() => {
              setScenarioId(s.id);
              dispatch({ type: "reset" });
            }}
            className={`rounded-full border px-4 py-1.5 text-sm ${
              s.id === scenarioId ? "border-cyan bg-cyan/15 text-text" : "border-line text-muted hover:text-text"
            }`}
          >
            {s.label}
          </button>
        ))}
      </div>
      <p className="card mt-4 w-fit px-4 py-3">“{scenario.message}”</p>

      <div className="mt-5">
        <div aria-hidden className="mb-3 h-1 overflow-hidden rounded-full bg-ink-700">
          <motion.div
            className="h-full origin-left bg-cyan"
            initial={false}
            animate={{ scaleX: (stage + 1) / architectureNodes.length }}
            transition={{ duration: running ? 0.9 : 0.3, ease: "easeInOut" }}
          />
        </div>
        <div
          role="tablist"
          aria-label="Agent workflow stages"
          className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-7"
          onKeyDown={(e) => {
            if (onKey(e.key)) e.preventDefault();
          }}
        >
          {architectureNodes.map((n, i) => {
            const selected = i === stage;
            return (
              <button
                key={n.id}
                type="button"
                role="tab"
                id={`arch-tab-${n.id}`}
                aria-selected={selected}
                aria-controls="arch-panel"
                tabIndex={selected ? 0 : -1}
                onClick={() => select(i)}
                className={`rounded-xl border px-3 py-3 text-left text-sm transition-colors ${
                  selected
                    ? "border-cyan bg-cyan/10 text-text"
                    : i < stage
                      ? "border-blue/50 bg-ink-900 text-text"
                      : "border-line bg-ink-900 text-muted hover:border-blue hover:text-text"
                }`}
              >
                <span className="block font-mono text-xs text-violet">{i + 1}</span>
                {n.short}
              </button>
            );
          })}
        </div>

        <div id="arch-panel" role="tabpanel" aria-labelledby={`arch-tab-${node.id}`} className="card mt-4 p-6">
          <div className="lg:min-h-64">
            <h3 className="font-display text-lg font-semibold">{node.label}</h3>
            <p className="mt-2 max-w-3xl text-muted">{node.detail}</p>
            <p className="mt-4 text-lg" aria-live="polite">
              {step}
            </p>

            {(waiting || (stage === OUTPUT && approved)) && (
              <div className="mt-4 max-w-2xl rounded-xl border border-line bg-ink-950 p-4">
                <p className="text-sm text-muted">
                  {approved ? "Approved by you (sample)" : revisions ? "Sample draft, rewritten" : "Sample draft"}
                </p>
                <p className="mt-1">{draft}</p>
              </div>
            )}
          </div>

          <div className="mt-5 flex flex-wrap gap-2">
            {waiting ? (
              <>
                <button type="button" className="btn btn-primary" onClick={() => dispatch({ type: "approve" })}>
                  <Check size={18} aria-hidden /> Approve and send
                </button>
                <button type="button" className="btn btn-ghost" onClick={() => dispatch({ type: "reject" })}>
                  <Undo2 size={18} aria-hidden /> Send back
                </button>
              </>
            ) : running ? (
              <button type="button" className="btn btn-ghost" onClick={() => dispatch({ type: "pause" })}>
                <Pause size={18} aria-hidden /> Pause
              </button>
            ) : stage === OUTPUT ? (
              <button type="button" className="btn btn-primary" onClick={() => dispatch({ type: "start" })}>
                <RotateCcw size={18} aria-hidden /> Run again
              </button>
            ) : (
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => dispatch({ type: stage === 0 ? "start" : "resume" })}
              >
                <Play size={18} aria-hidden /> {stage === 0 ? "Run sample" : "Continue from here"}
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
