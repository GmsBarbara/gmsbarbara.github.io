"use client";

import { useEffect, useRef } from "react";
import styles from "./Portrait.module.css";

type Props = {
  name: string;
  since: string;
  sinceLabel: string;
  focus: string;
};

/** Foto do topo. O fundo e os cartões acompanham o mouse em camadas. */
export function Portrait({ name, since, sinceLabel, focus }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    const onMove = (event: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        el.style.setProperty("--mx", (event.clientX / window.innerWidth - 0.5).toFixed(3));
        el.style.setProperty("--my", (event.clientY / window.innerHeight - 0.5).toFixed(3));
      });
    };

    window.addEventListener("pointermove", onMove);
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div ref={ref} className={styles.portrait}>
      <div className={styles.back} aria-hidden="true">
        <div className={styles.glow} />
        <div className={styles.ring} />
        <div className={styles.orbit}>
          <span className={styles.dot} />
        </div>
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element -- site estático, sem otimização de imagem */}
      <img src="/barbara.webp" alt={`Foto de ${name}`} className={styles.photo} width={760} height={1021} />
      <div className={`${styles.badge} ${styles.badgeLeft}`}>
        <p className={styles.badgeNumber}>{since}</p>
        <p className={styles.badgeText}>{sinceLabel}</p>
      </div>
      <div className={`${styles.badge} ${styles.badgeRight}`}>
        <p className={styles.badgeLabel}>Foco</p>
        <p className={styles.badgeStrong}>{focus}</p>
      </div>
    </div>
  );
}
