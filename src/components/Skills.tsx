import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import { skillGroups } from "../data/content";
import { findEvidence } from "../lib/evidence";
import Reveal from "./Reveal";

export default function Skills({ onOpenProject }: { onOpenProject: () => void }) {
  const [selected, setSelected] = useState<string | null>(null);

  return (
    <section id="skills" className="mx-auto max-w-6xl px-5 py-16">
      <Reveal>
        <h2 className="section-title">Technical skills</h2>
        <p className="mt-3 max-w-2xl text-muted">Select a skill to see where I've used it.</p>
      </Reveal>
      <div className="mt-8 grid items-start gap-4 sm:grid-cols-2">
        {skillGroups.map((g) => {
          const active = selected && g.items.includes(selected) ? selected : null;
          const evidence = active ? findEvidence(active) : [];
          const panelId = `skill-panel-${g.title.replace(/\W+/g, "-").toLowerCase()}`;
          return (
            <Reveal key={g.title}>
              <div className="card p-5">
                <h3 className="font-display text-lg font-semibold">{g.title}</h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {g.items.map((s) => (
                    <li key={s}>
                      <button
                        type="button"
                        className="chip chip-button"
                        aria-expanded={s === active}
                        aria-controls={panelId}
                        onClick={() => setSelected(s === selected ? null : s)}
                      >
                        {s}
                      </button>
                    </li>
                  ))}
                </ul>
                <div id={panelId} aria-live="polite">
                  {active && (
                    <motion.div
                      key={active}
                      initial={{ opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.25 }}
                      className="mt-5 border-t border-line pt-4"
                    >
                      {evidence.length === 0 ? (
                        <p className="text-sm text-muted">
                          {active} is part of my toolkit.{" "}
                          <a href="#contact" className="text-cyan underline">
                            Ask me about it
                          </a>
                        </p>
                      ) : (
                        <ul className="space-y-4">
                          {evidence.map((e) => (
                            <li key={e.kind + e.title}>
                              <a
                                href={e.href}
                                className="group block"
                                onClick={e.kind === "Project" ? onOpenProject : undefined}
                              >
                                <span className="text-xs text-violet">{e.kind}</span>
                                <span className="flex items-center gap-1.5 font-medium group-hover:text-cyan">
                                  {e.title} <ArrowRight size={14} className="shrink-0" aria-hidden />
                                </span>
                                <span className="mt-1 block text-sm text-muted">{e.detail}</span>
                              </a>
                            </li>
                          ))}
                        </ul>
                      )}
                    </motion.div>
                  )}
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
