import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { projects } from "../data/content";
import { filterProjects, type CategoryFilter } from "../lib/filterProjects";
import { projectId } from "../lib/evidence";
import ProjectDemo from "./ProjectDemos";
import Reveal from "./Reveal";

const categories: CategoryFilter[] = [
  "All",
  ...Array.from(new Set(projects.map((p) => p.category))),
];

export default function ProjectExplorer() {
  const [category, setCategory] = useState<CategoryFilter>("All");
  const reduce = useReducedMotion();
  const [query, setQuery] = useState("");

  const results = useMemo(() => filterProjects(projects, category, query), [category, query]);

  return (
    <section id="projects" className="mx-auto max-w-6xl px-5 py-16">
      <Reveal>
        <h2 className="section-title">Project explorer</h2>
        <p className="mt-3 max-w-2xl text-muted">
          Filter by category or search by technology, then open a card to see what I built. The
          agent platform is a private company system.
        </p>
      </Reveal>

      <div className="mt-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div role="group" aria-label="Filter by category" className="flex flex-wrap gap-2">
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={category === c}
              onClick={() => setCategory(c)}
              className={`rounded-full border px-4 py-1.5 text-sm transition-colors ${
                category === c
                  ? "border-cyan bg-cyan/15 text-text"
                  : "border-line text-muted hover:text-text"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <label className="relative block md:w-72">
          <span className="sr-only">Search projects</span>
          <Search
            size={16}
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted"
            aria-hidden
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search e.g. n8n, Zoho, Odoo"
            className="w-full rounded-lg border border-line bg-ink-900 py-2 pl-9 pr-3 text-sm placeholder:text-muted/70"
          />
        </label>
      </div>

      <p className="mt-4 text-sm text-muted" role="status" aria-live="polite">
        {results.length} {results.length === 1 ? "project" : "projects"} shown
      </p>

      {results.length === 0 ? (
        <div className="card mt-4 p-8 text-center text-muted">
          No projects match your search.{" "}
          <button
            type="button"
            className="text-cyan underline"
            onClick={() => {
              setQuery("");
              setCategory("All");
            }}
          >
            Reset filters
          </button>
        </div>
      ) : (
        <ul className="relative mt-4 grid items-start gap-4 md:grid-cols-2">
          <AnimatePresence mode="popLayout" initial={false}>
          {results.map((p) => (
            <motion.li
              key={p.id}
              id={projectId(p.id)}
              className="jump-target"
              layout={reduce ? false : "position"}
              initial={reduce ? false : { opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={reduce ? undefined : { opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.25 }}
            >
              <article className="card h-full p-6">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="chip">{p.category}</span>
                  <span className="text-xs text-muted">{p.kind}</span>
                </div>
                <h3 className="mt-3 font-display text-lg font-semibold">{p.title}</h3>
                <p className="mt-2 text-muted">
                  <span className="font-medium text-text">Need: </span>
                  {p.need}
                </p>
                <details className="mt-3">
                  <summary className="cursor-pointer text-sm text-cyan">What I built</summary>
                  <p className="mt-2 text-muted">{p.built}</p>
                </details>
                <ul className="mt-4 flex flex-wrap gap-2" aria-label="Technologies">
                  {p.tech.map((t) => (
                    <li key={t} className="chip">
                      {t}
                    </li>
                  ))}
                </ul>
                {p.id === "agent-platform" && (
                  <a href="#case-study" className="mt-4 inline-block text-sm text-cyan underline">
                    Read the case study
                  </a>
                )}
                <ProjectDemo id={p.id} />
              </article>
            </motion.li>
          ))}
          </AnimatePresence>
        </ul>
      )}
    </section>
  );
}
