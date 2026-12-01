import { ContactForm } from "@/components/ContactForm";
import { Portrait } from "@/components/Portrait";
import { ProjectPreview } from "@/components/ProjectPreview";
import { profile, projects, steps } from "@/data/profile";
import styles from "./page.module.css";

export default function Home() {
  return (
    <div className={styles.page}>
      <nav className={styles.nav} aria-label="Navegação principal">
        <a href="#projetos">Projetos</a>
        <a href="#processo">Processo</a>
        <a href="#contato" className={styles.navCta}>
          Fale comigo
        </a>
      </nav>

      <main>
        <section className={styles.hero} aria-labelledby="titulo">
          <div className={styles.heroText}>
            <p className={styles.role}>{profile.role}</p>
            <h1 id="titulo" className={styles.title}>
              Construo sistemas que aguentam o <em>dia a dia</em> de verdade.
            </h1>
            <p className={styles.intro}>{profile.intro}</p>
            <div className={styles.actions}>
              <a href="#projetos" className={styles.primary}>
                Ver projetos
              </a>
              <a href={profile.github} className={styles.secondary} target="_blank" rel="noreferrer">
                GitHub
              </a>
            </div>
          </div>

          <Portrait name={profile.name} since={profile.since} sinceLabel={profile.sinceLabel} focus={profile.focus} />
        </section>

        <section id="projetos" className={styles.section} aria-labelledby="titulo-projetos">
          <h2 id="titulo-projetos" className={styles.heading}>
            Projetos
          </h2>
          <ul className={styles.projects}>
            {projects.map((project) => (
              <li key={project.slug} className={styles.card}>
                <ProjectPreview kind={project.preview} />
                <div className={styles.cardBody}>
                  <h3 className={styles.cardTitle}>{project.name}</h3>
                  <p className={styles.cardText}>
                    {project.summary}
                    {project.status === "em construção" && " Em construção."}
                  </p>
                  <p className={styles.stack}>{project.stack.join(" · ")}</p>
                  {project.links.length > 0 && (
                    <div className={styles.cardLinks}>
                      {project.links.map((link) => (
                        <a key={link.href} href={link.href} target="_blank" rel="noreferrer" className={styles.cardLink}>
                          {link.label}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section id="processo" className={`${styles.section} ${styles.panel}`} aria-labelledby="titulo-processo">
          <h2 id="titulo-processo" className={styles.heading}>
            Do problema ao deploy
          </h2>
          <ol className={styles.steps}>
            {steps.map((step, index) => (
              <li key={step.title} className={styles.step}>
                <span className={styles.stepNumber} aria-hidden="true">
                  {index + 1}
                </span>
                <strong className={styles.stepTitle}>{step.title}</strong>
                <span className={styles.stepText}>{step.description}</span>
              </li>
            ))}
          </ol>
        </section>

        <section id="contato" className={styles.contact} aria-labelledby="titulo-contato">
          <div className={styles.contactText}>
            <h2 id="titulo-contato" className={styles.contactTitle}>
              Vamos construir algo <em>juntos</em>.
            </h2>
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer">
              linkedin.com/in/devbarbara
            </a>
            <p className={styles.signature} aria-hidden="true">
              Barbara
            </p>
          </div>
          <ContactForm email={profile.email} />
        </section>
      </main>
    </div>
  );
}
