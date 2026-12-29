import type { PointerEvent } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";
import { profile } from "../data/content";

export default function TiltPhoto({ moving }: { moving: boolean }) {
  const rotateX = useSpring(useMotionValue(0), { stiffness: 180, damping: 16 });
  const rotateY = useSpring(useMotionValue(0), { stiffness: 180, damping: 16 });

  const move = (e: PointerEvent<HTMLDivElement>) => {
    if (!moving || e.pointerType !== "mouse") return;
    const box = e.currentTarget.getBoundingClientRect();
    rotateY.set(((e.clientX - box.left) / box.width - 0.5) * 22);
    rotateX.set(((e.clientY - box.top) / box.height - 0.5) * -22);
  };
  const rest = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <div
      className="mb-8 w-32 md:float-right md:ml-10 md:w-60"
      style={{ perspective: 800 }}
      onPointerMove={move}
      onPointerLeave={rest}
    >
      <motion.img
        src={`${import.meta.env.BASE_URL}${profile.photoFile}`}
        alt={profile.name}
        width={425}
        height={477}
        style={{ rotateX, rotateY }}
        className="h-auto w-full rounded-2xl border border-line"
      />
    </div>
  );
}
