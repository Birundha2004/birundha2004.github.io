import { useRef, useState } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { Briefcase, ChevronDown } from "lucide-react";
import { experience } from "../data/content";
import { experienceId } from "../lib/evidence";
import Reveal from "./Reveal";

const PREVIEW = 2;

export default function Experience() {
  const list = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: list, offset: ["start 70%", "end 60%"] });
  const drawn = useSpring(scrollYProgress, { stiffness: 120, damping: 25 });
  const [open, setOpen] = useState<Record<number, boolean>>({});
  return (
    <section id="experience" className="mx-auto max-w-6xl px-5 py-16">
      <Reveal>
        <h2 className="section-title">Professional experience</h2>
      </Reveal>
      <ol ref={list} className="relative mt-8 space-y-5 border-l border-line pl-6">
        <motion.li aria-hidden role="presentation" className="timeline-line" style={{ scaleY: drawn }} />
        {experience.map((e, i) => (
          <li key={e.role + e.company} id={experienceId(i)} className="jump-target relative">
            <span
              aria-hidden
              className="absolute -left-[33px] top-6 h-3 w-3 rounded-full bg-cyan ring-4 ring-ink-950"
            />
            <Reveal delay={i * 0.05}>
              <article className="card p-6">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display text-xl font-semibold">
                    <Briefcase size={18} className="mr-2 inline text-blue" aria-hidden />
                    {e.role} — {e.company}
                  </h3>
                  <span className="chip">{e.period}</span>
                </div>
                <ul id={`experience-points-${i}`} className="mt-4 list-disc space-y-1.5 pl-5 text-muted marker:text-violet">
                  {(open[i] ? e.points : e.points.slice(0, PREVIEW)).map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
                {e.points.length > PREVIEW && (
                  <button
                    type="button"
                    className="mt-4 inline-flex items-center gap-1.5 py-1 text-sm text-cyan"
                    aria-expanded={!!open[i]}
                    aria-controls={`experience-points-${i}`}
                    onClick={() => setOpen((o) => ({ ...o, [i]: !o[i] }))}
                  >
                    {open[i] ? "Show less" : `Show ${e.points.length - PREVIEW} more`}
                    <ChevronDown size={16} className={open[i] ? "rotate-180" : ""} aria-hidden />
                  </button>
                )}
              </article>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}
