"use client";

import { useState, type FormEvent } from "react";
import styles from "./ContactForm.module.css";

/**
 * O site é estático, então o formulário abre o app de e-mail
 * de quem está visitando, já com a mensagem preenchida.
 */
export function ContactForm({ email }: { email: string }) {
  const [opened, setOpened] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const from = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    const subject = `Contato pelo portfólio${name ? `: ${name}` : ""}`;
    const body = `${message}\n\n${name}${from ? ` (${from})` : ""}`;
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setOpened(true);
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <label className={styles.field}>
        Seu nome
        <input name="name" type="text" autoComplete="name" required />
      </label>
      <label className={styles.field}>
        Seu e-mail
        <input name="email" type="email" autoComplete="email" required />
      </label>
      <label className={styles.field}>
        Mensagem
        <textarea name="message" rows={4} required />
      </label>
      <button type="submit" className={styles.button}>
        Enviar mensagem
      </button>
      {opened && (
        <p className={styles.hint} role="status">
          Seu app de e-mail foi aberto com a mensagem. Se não abriu, escreva para {email}.
        </p>
      )}
    </form>
  );
}
