import { useEffect, useState } from "react";
import { automated } from "../data/content";

/** Types through things Birundha has automated. Screen readers get the full list once. */
export default function TypedLine({ moving }: { moving: boolean }) {
  const [index, setIndex] = useState(0);
  const [length, setLength] = useState(automated[0].length);
  const [deleting, setDeleting] = useState(false);
  const word = automated[index];

  useEffect(() => {
    if (!moving) return;
    let wait = deleting ? 25 : 55;
    if (!deleting && length === word.length) wait = 1900;
    const t = window.setTimeout(() => {
      if (deleting) {
        if (length > 0) return setLength(length - 1);
        setDeleting(false);
        setIndex((index + 1) % automated.length);
      } else if (length < word.length) setLength(length + 1);
      else setDeleting(true);
    }, wait);
    return () => window.clearTimeout(t);
  }, [moving, index, length, deleting, word]);

  return (
    <p className="mt-6 text-lg md:text-xl">
      <span className="sr-only">I've worked on automating {automated.join(", ")}.</span>
      <span aria-hidden>
        <span className="text-muted">I've worked on automating </span>
        <span className="block min-h-7 whitespace-nowrap font-semibold text-cyan sm:inline-block">
          {moving ? word.slice(0, length) : word}
          <span className="caret" />
        </span>
      </span>
    </p>
  );
}
