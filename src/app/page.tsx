import { Receipt } from "@/components/Receipt";
import { experience, profile, projects } from "@/data/profile";
import styles from "./page.module.css";

export default function Home() {
  const published = projects.filter((p) => p.status === "publicado");
  const upcoming = projects.filter((p) => p.status === "em construção");

  return (
    <main className={styles.page}>
      <section className={styles.hero} aria-labelledby="nome">
        <div className={styles.heroText}>
          <h1 id="nome" className={styles.name}>
            {profile.name}
          </h1>
          <p className={styles.role}>{profile.role}</p>
          <p className={styles.intro}>{profile.intro}</p>
          <nav className={styles.actions} aria-label="Links principais">
            <a className={styles.primary} href="#projetos">
              Ver projetos
            </a>
            <a href={profile.github} target="_blank" rel="noreferrer">
              GitHub
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
          </nav>
        </div>
        <Receipt />
      </section>

      <section id="projetos" className={styles.section} aria-labelledby="titulo-projetos">
        <h2 id="titulo-projetos" className={styles.heading}>
          Projetos
        </h2>

        <ul className={styles.projects}>
          {published.map((project) => (
            <li key={project.slug} className={styles.project}>
              <h3 className={styles.projectName}>{project.name}</h3>
              <p>{project.summary}</p>
              <ul className={styles.stack} aria-label="Tecnologias">
                {project.stack.map((tech) => (
                  <li key={tech}>{tech}</li>
                ))}
              </ul>
              {project.links.map((link) => (
                <a key={link.href} href={link.href} target="_blank" rel="noreferrer">
                  {link.label}
                </a>
              ))}
            </li>
          ))}
        </ul>

        {upcoming.length > 0 && (
          <div className={styles.upcoming}>
            <h3 className={styles.subheading}>Em construção</h3>
            <ul>
              {upcoming.map((project) => (
                <li key={project.slug}>
                  <strong>{project.name}.</strong> {project.summary}
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>

      <section className={styles.section} aria-labelledby="titulo-experiencia">
        <h2 id="titulo-experiencia" className={styles.heading}>
          Experiência
        </h2>
        <ol className={styles.timeline}>
          {experience.map((role) => (
            <li key={`${role.title}-${role.period}`} className={styles.entry}>
              <p className={styles.period}>{role.period}</p>
              <div>
                <h3 className={styles.roleTitle}>
                  {role.title} <span className={styles.company}>na {role.company}</span>
                </h3>
                <p>{role.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <footer className={styles.footer}>
        <h2 className={styles.heading}>Contato</h2>
        <p>
          Estou aberta a novas oportunidades como desenvolvedora full stack. O jeito mais rápido de falar comigo é
          pelo e-mail <a href={`mailto:${profile.email}`}>{profile.email}</a> ou pelo{" "}
          <a href={profile.linkedin} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          .
        </p>
      </footer>
    </main>
  );
}
