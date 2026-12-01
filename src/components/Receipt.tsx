import { profile, receipt } from "@/data/profile";
import styles from "./Receipt.module.css";

/** Cupom fiscal com a stack: o elemento de destaque do topo. */
export function Receipt() {
  return (
    <figure className={styles.receipt} aria-label="Resumo da stack em formato de cupom fiscal">
      <header className={styles.head}>
        <p className={styles.store}>{profile.name}</p>
        <p>{profile.location}</p>
        <p>CUPOM DE HABILIDADES</p>
      </header>

      <ol className={styles.items}>
        {receipt.map((line, index) => (
          <li key={line.item} className={styles.line}>
            <span className={styles.code}>{String(index + 1).padStart(3, "0")}</span>
            <span className={styles.item}>{line.item}</span>
            <span className={styles.dots} aria-hidden="true" />
            <span className={styles.detail}>{line.detail}</span>
          </li>
        ))}
      </ol>

      <p className={styles.count}>QTD. ITENS: {receipt.length}</p>

      <p className={styles.total}>
        <span>TOTAL</span>
        <span>{profile.role}</span>
      </p>

      <p className={styles.thanks}>Obrigada pela visita. Volte sempre.</p>
    </figure>
  );
}
