import type { Preview } from "@/data/profile";
import styles from "./ProjectPreview.module.css";

/** Ilustração do projeto no topo do cartão, feita em HTML e CSS. */
export function ProjectPreview({ kind }: { kind: Preview }) {
  if (kind === "api") {
    return (
      <div className={`${styles.box} ${styles.code}`} aria-hidden="true">
        <span className={styles.dim}>GET /groups/viagem/balances</span>
        <span>
          Ana <span className={styles.plus}>+ R$ 200,00</span>
        </span>
        <span>
          Bia <span className={styles.minus}>− R$ 50,00</span>
        </span>
        <span>
          Caio <span className={styles.minus}>− R$ 150,00</span>
        </span>
      </div>
    );
  }

  if (kind === "pomodoro") {
    return (
      <div className={`${styles.box} ${styles.sakura}`}>
        <div className={styles.device}>
          {/* eslint-disable-next-line @next/next/no-img-element -- site estático, sem otimização de imagem */}
          <img
            src="/pomodoro-app.webp"
            alt="Tela do app Sakura com a trilha do ciclo completa e a cerejeira florida"
            width={780}
            height={1520}
            className={styles.screen}
          />
        </div>
      </div>
    );
  }

  if (kind === "chat") {
    return (
      <div className={`${styles.box} ${styles.chat}`} aria-hidden="true">
        <span className={styles.question}>O que diz a cláusula 4?</span>
        <span className={styles.answer}>Aviso de 30 dias. Fonte: contrato.pdf, p. 3</span>
      </div>
    );
  }

  return (
    <div className={`${styles.box} ${styles.bars}`} aria-hidden="true">
      {[40, 72, 56, 90, 64].map((h) => (
        <span key={h} style={{ height: `${h}%` }} />
      ))}
    </div>
  );
}
