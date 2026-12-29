import { ContactForm } from "./components/ContactForm";
import { useRevealOnScroll, useTheme } from "./hooks";
import { profile } from "./data/profile";
import { credentials, leadership, projects, skillGroups, type Project, type ProjectStatus } from "./data/projects";

const statusLabel: Record<ProjectStatus, string> = {
  shipped: "Shipped",
  "in-progress": "In progress",
  concept: "Concept",
};

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="card reveal" id={project.slug}>
      <header className="card__head">
        <span className={`badge badge--${project.status}`}>{statusLabel[project.status]}</span>
        <span className="muted">{project.year}</span>
      </header>
      <h3>{project.name}</h3>
      <p>{project.summary}</p>
      <ul className="highlights">
        {project.highlights.map((h) => (
          <li key={h}>{h}</li>
        ))}
      </ul>
      <ul className="stack" aria-label="Stack">
        {project.stack.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ul>
      {project.repo && (
        <a className="link" href={project.repo} target="_blank" rel="noopener noreferrer">
          View source on GitHub →
        </a>
      )}
    </article>
  );
}

export function App() {
  useRevealOnScroll();
  const [theme, setTheme] = useTheme();
  const featured = projects.filter((p) => p.featured);
  const others = projects.filter((p) => !p.featured);

  return (
    <>
      <a className="skip" href="#work">Skip to work</a>

      <header className="site-header">
        <a className="brand" href="#top" aria-label="Back to top">FA</a>
        <nav aria-label="Primary">
          <a href="#work">Work</a>
          <a href="#approach">Approach</a>
          <a href="#skills">Skills</a>
          <a href="#contact" className="btn btn--small">Contact</a>
        </nav>
        <button
          type="button"
          className="theme-toggle"
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
        >
          {theme === "dark" ? "☀" : "☾"}
        </button>
      </header>

      <main id="top">
        <section className="hero">
          <p className="eyebrow">{profile.location} · Available for work</p>
          <h1>
            {profile.name}
            <span>{profile.headline}.</span>
          </h1>
          <p className="lede">{profile.tagline}</p>
          <ul className="focus" aria-label="Focus areas">
            {profile.focus.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
          <div className="hero__actions">
            <a className="btn btn--primary" href="#work">View work</a>
            <a className="btn" href="#contact">Get in touch</a>
            <a className="btn btn--ghost" href={profile.github} target="_blank" rel="noopener noreferrer">GitHub</a>
          </div>
        </section>

        <section id="work" className="section">
          <h2 className="reveal">Selected work</h2>
          <div className="grid">
            {featured.map((p) => (
              <ProjectCard key={p.slug} project={p} />
            ))}
          </div>
          <h3 className="sub">More projects</h3>
          <div className="grid">
            {others.map((p) => (
              <ProjectCard key={p.slug} project={p} />
            ))}
          </div>
        </section>

        <section id="approach" className="section">
          <h2 className="reveal">Engineering approach</h2>
          <div className="principles">
            <div className="reveal"><h3>Security by design</h3><p>Security is part of the architecture, interfaces, data flow, and implementation, not something added at the end.</p></div>
            <div className="reveal"><h3>Clear boundaries</h3><p>Components, services, users, and data have explicit interfaces that are easy to read and to test.</p></div>
            <div className="reveal"><h3>Human in the loop</h3><p>AI systems propose, deterministic rules check, and a person decides on anything with real-world consequences.</p></div>
            <div className="reveal"><h3>Connected systems</h3><p>Frontend, backend, embedded devices, communication layers, and cloud services are designed as one system.</p></div>
          </div>
        </section>

        <section id="skills" className="section">
          <h2 className="reveal">Skills</h2>
          <div className="skill-grid">
            {skillGroups.map((g) => (
              <div key={g.title} className="reveal">
                <h3>{g.title}</h3>
                <ul className="stack">
                  {g.items.map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="two-col">
            <div className="reveal">
              <h3>Credentials</h3>
              <ul className="plain">{credentials.map((c) => <li key={c}>{c}</li>)}</ul>
            </div>
            <div className="reveal">
              <h3>Leadership</h3>
              <ul className="plain">{leadership.map((l) => <li key={l}>{l}</li>)}</ul>
            </div>
          </div>
        </section>

        <section id="contact" className="section contact">
          <div className="contact__intro reveal">
            <h2>Have a system to build?</h2>
            <p>For engineering collaborations, product work, or a technical conversation, send a message. You can also reach me directly.</p>
            <ul className="plain">
              <li><a href={`mailto:${profile.email}`}>{profile.email}</a></li>
              <li><a href={profile.phoneHref}>{profile.phone}</a></li>
              <li><a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
            </ul>
          </div>
          <div className="reveal">
            <ContactForm />
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <span className="muted">Built with React, TypeScript and Vite · Deployed on Vercel</span>
      </footer>
    </>
  );
}
