import { useEffect, useState } from "react";
import { architectureNodes, scenarios } from "../data/content";
import Reveal from "./Reveal";

export default function ArchitectureDiagram() {
  const [active, setActive] = useState(0);
  const node = architectureNodes[active];
  const [scenarioId, setScenarioId] = useState(scenarios[0].id);
  const [running, setRunning] = useState(false);
  const scenario = scenarios.find((s) => s.id === scenarioId) ?? scenarios[0];

  useEffect(() => {
    if (!running) return;
    if (active === architectureNodes.length - 1) {
      setRunning(false);
      return;
    }
    const t = window.setTimeout(() => setActive((i) => i + 1), 1800);
    return () => window.clearTimeout(t);
  }, [running, active]);

  const select = (i: number) => {
    setRunning(false);
    setActive(i);
  };

  const move = (delta: number) => {
    setRunning(false);
    setActive((i) => (i + delta + architectureNodes.length) % architectureNodes.length);
  };

  return (
    <section id="architecture" className="mx-auto max-w-6xl px-5 py-16">
      <Reveal>
        <h2 className="section-title">Try the workflow</h2>
        <p className="mt-3 max-w-2xl text-muted">
          Pick a sample enquiry and run it, or select any stage. This is a simplified illustration
          with made-up data, not a live system.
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
              select(0);
            }}
            className={`rounded-full border px-4 py-1.5 text-sm ${
              s.id === scenarioId ? "border-cyan bg-cyan/15 text-text" : "border-line text-muted hover:text-text"
            }`}
          >
            {s.label}
          </button>
        ))}
        <button
          type="button"
          className="btn btn-primary !py-2"
          onClick={() => {
            if (running) return setRunning(false);
            setActive(0);
            setRunning(true);
          }}
        >
          {running ? "Pause" : "Run sample"}
        </button>
      </div>
      <p className="card mt-4 inline-block px-4 py-3">“{scenario.message}”</p>

      <div className="mt-5">
        <ol
          role="tablist"
          aria-label="Agent workflow stages"
          className="flex flex-col gap-2 lg:flex-row lg:items-stretch lg:gap-0"
          onKeyDown={(e) => {
            if (e.key === "ArrowRight" || e.key === "ArrowDown") {
              e.preventDefault();
              move(1);
            } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
              e.preventDefault();
              move(-1);
            }
          }}
        >
          {architectureNodes.map((n, i) => {
            const selected = i === active;
            return (
              <li key={n.id} className="flex flex-1 flex-col items-stretch lg:flex-row lg:items-center">
                <button
                  type="button"
                  role="tab"
                  id={`arch-tab-${n.id}`}
                  aria-selected={selected}
                  aria-controls="arch-panel"
                  tabIndex={selected ? 0 : -1}
                  onClick={() => select(i)}
                  className={`flex-1 rounded-xl border px-3 py-3 text-left text-sm transition-colors lg:text-center ${
                    selected
                      ? "border-cyan bg-cyan/10 text-text shadow-[0_0_30px_-8px_rgb(34_211_238/0.6)]"
                      : "border-line bg-ink-900 text-muted hover:border-blue hover:text-text"
                  }`}
                >
                  <span className="block font-mono text-xs text-violet">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {n.label}
                </button>
                {i < architectureNodes.length - 1 && (
                  <span
                    aria-hidden
                    className="self-center py-1 text-blue lg:px-1 lg:py-0"
                  >
                    <span className="lg:hidden">↓</span>
                    <span className="hidden lg:inline">→</span>
                  </span>
                )}
              </li>
            );
          })}
        </ol>

        <div
          id="arch-panel"
          role="tabpanel"
          aria-labelledby={`arch-tab-${node.id}`}
          className="card mt-5 p-6"
        >
          <h3 className="font-display text-lg font-semibold">
            <span className="gradient-text">{node.label}</span>
          </h3>
          <p className="mt-2 text-muted">{node.detail}</p>
          <p className="mt-3 border-l-2 border-cyan pl-3" aria-live="polite">
            {scenario.steps[active]}
          </p>
          <div className="mt-4 flex gap-2">
            <button type="button" className="btn btn-ghost !py-2" onClick={() => move(-1)}>
              Previous stage
            </button>
            <button type="button" className="btn btn-ghost !py-2" onClick={() => move(1)}>
              Next stage
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
