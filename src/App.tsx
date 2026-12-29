import { profile } from "./data/profile";
import { credentials, leadership, projects, skillGroups, type Project, type ProjectStatus } from "./data/projects";

const statusLabel: Record<ProjectStatus, string> = {
  shipped: "Shipped",
  "in-progress": "In progress",
  concept: "Concept",
};

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="card" id={project.slug}>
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
          View source on GitHub
        </a>
      )}
    </article>
  );
}

export function App() {
  const featured = projects.filter((p) => p.featured);
  const others = projects.filter((p) => !p.featured);

  return (
    <>
      <a className="skip" href="#work">
        Skip to work
      </a>

      <header className="site-header">
        <nav aria-label="Primary">
          <a href="#work">Work</a>
          <a href="#approach">Approach</a>
          <a href="#skills">Skills</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main>
        <section className="hero">
          <p className="eyebrow">{profile.location}</p>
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
          <p className="muted">{profile.availability}</p>
        </section>

        <section id="work" className="section">
          <h2>Selected work</h2>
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
          <h2>Engineering approach</h2>
          <div className="principles">
            <div>
              <h3>Security by design</h3>
              <p>Security is part of the architecture, interfaces, data flow, and implementation, not something added at the end.</p>
            </div>
            <div>
              <h3>Clear boundaries</h3>
              <p>Components, services, users, and data have explicit interfaces that are easy to read and to test.</p>
            </div>
            <div>
              <h3>Human in the loop</h3>
              <p>AI systems propose, deterministic rules check, and a person decides on anything with real-world consequences.</p>
            </div>
            <div>
              <h3>Connected systems</h3>
              <p>Frontend, backend, embedded devices, communication layers, and cloud services are designed as one system.</p>
            </div>
          </div>
        </section>

        <section id="skills" className="section">
          <h2>Skills</h2>
          <div className="skill-grid">
            {skillGroups.map((g) => (
              <div key={g.title}>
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
            <div>
              <h3>Credentials</h3>
              <ul className="plain">
                {credentials.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3>Leadership</h3>
              <ul className="plain">
                {leadership.map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section id="contact" className="section contact">
          <h2>Have a system to build?</h2>
          <p>For engineering collaborations, product work, or a technical conversation, get in touch.</p>
          <p className="contact__links">
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
            <a href={profile.phoneHref}>{profile.phone}</a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
            <a href={profile.github} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
          </p>
        </section>
      </main>

      <footer className="site-footer">
        <span>© {new Date().getFullYear()} {profile.name}</span>
      </footer>
    </>
  );
}
