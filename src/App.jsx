import { useEffect, useState } from "react";
import { process, profile, projects, proof, services, skills } from "./data";
import "./App.css";

function scrollToId(id, behavior = "smooth") {
  document.getElementById(id)?.scrollIntoView({ behavior, block: "start" });
}

function scrollToContact(event) {
  event?.preventDefault();
  window.history.replaceState(null, "", "#contact");
  scrollToId("contact");
}

function buildBrief({ name, email, details }) {
  return [
    `Hi Pankaj, I would like to discuss a freelance project.`,
    name && `Name: ${name}`,
    email && `Email: ${email}`,
    details && `What I am building: ${details}`,
  ]
    .filter(Boolean)
    .join("\n");
}

function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <a className="brand" href="#top">
        <img src={profile.photo} alt="" />
        {profile.name}
      </a>
      <button
        className="menu-toggle"
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
      >
        Menu
      </button>
      <nav className={open ? "nav open" : "nav"}>
        <a href="#work" onClick={() => setOpen(false)}>
          Work
        </a>
        <a href="#services" onClick={() => setOpen(false)}>
          Services
        </a>
        <a href="#about" onClick={() => setOpen(false)}>
          About
        </a>
        <a
          href="#contact"
          onClick={(event) => {
            setOpen(false);
            scrollToContact(event);
          }}
        >
          Contact
        </a>
        <a href={profile.resume} download="Pankaj-Sharma-Resume.pdf" onClick={() => setOpen(false)}>
          Resume
        </a>
        <a
          className="nav-cta"
          href="#contact"
          onClick={(event) => {
            setOpen(false);
            scrollToContact(event);
          }}
        >
          Book a call
        </a>
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-copy">
        <div className="hero-identity">
          <img src={profile.photo} alt="Pankaj Sharma" />
          <div>
            <strong>{profile.name}</strong>
            <span>{profile.role}</span>
          </div>
        </div>
        <p className="eyebrow">{profile.availability}</p>
        <h1>{profile.headline}</h1>
        <p className="lede">{profile.lede}</p>
        <div className="hero-actions">
          <a className="button primary" href="#work">
            See live work
          </a>
          <a className="button ghost" href="#contact" onClick={scrollToContact}>
            Book a call
          </a>
          <a className="button ghost" href={profile.resume} download="Pankaj-Sharma-Resume.pdf">
            Download resume
          </a>
        </div>
      </div>
      <a className="hero-proof" href="#ricochet">
        <img src="/projects/ricochet-dashboard.jpg" alt="Ricochet dashboard from a live product" />
        <span>Live product: Ricochet operations dashboard</span>
      </a>
    </section>
  );
}

function Proof() {
  return (
    <section className="proof" aria-label="Why clients hire me">
      {proof.map((item) => (
        <div key={item.label}>
          <strong>{item.value}</strong>
          <span>{item.label}</span>
        </div>
      ))}
    </section>
  );
}

function Services() {
  return (
    <section className="section" id="services">
      <div className="section-heading">
        <p className="eyebrow">Services</p>
        <h2>What I can build for you</h2>
      </div>
      <div className="service-grid">
        {services.map((service) => (
          <article className="card" key={service.title}>
            <h3>{service.title}</h3>
            <p>{service.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function Lightbox({ image, onClose }) {
  useEffect(() => {
    function onKey(event) {
      if (event.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  if (!image) return null;

  return (
    <div className="lightbox" role="dialog" aria-modal="true" aria-label={image.alt} onClick={onClose}>
      <button className="lightbox-close" type="button" onClick={onClose}>
        Close
      </button>
      <img src={image.src} alt={image.alt} onClick={(event) => event.stopPropagation()} />
    </div>
  );
}

function ProjectCard({ project, onOpenImage }) {
  const [active, setActive] = useState(0);
  const image = project.images[active];

  return (
    <article className="project" id={project.id}>
      <div className="project-media">
        {image ? (
          <button className="shot" type="button" onClick={() => onOpenImage(image)}>
            <img src={image.src} alt={image.alt} />
            <span>View larger</span>
          </button>
        ) : (
          <div className="image-fallback">
            <strong>{project.name}</strong>
            <p>Product walkthrough available on request</p>
          </div>
        )}
        {project.images.length > 1 && (
          <div className="thumbs">
            {project.images.map((item, index) => (
              <button
                key={item.src}
                type="button"
                className={index === active ? "thumb active" : "thumb"}
                onClick={() => setActive(index)}
                aria-label={item.alt}
              >
                <img src={item.src} alt="" />
              </button>
            ))}
          </div>
        )}
      </div>
      <div className="project-copy">
        <div className="project-kicker">
          <p className="eyebrow">{project.type}</p>
          {project.live && <span className="live-badge">Live</span>}
        </div>
        <h3>{project.name}</h3>
        <p className="role">{project.role}</p>
        <p className="audience">For {project.audience}</p>
        <p>{project.summary}</p>
        <ul>
          {project.points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
        <div className="tags">
          {project.stack.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
        {project.note && <p className="note">{project.note}</p>}
        {project.href && (
          <a className="text-link" href={project.href} target="_blank" rel="noreferrer">
            {project.hrefLabel}
          </a>
        )}
      </div>
    </article>
  );
}

function Work({ onOpenImage }) {
  return (
    <section className="section" id="work">
      <div className="section-heading">
        <p className="eyebrow">Selected work</p>
        <h2>Products I have shipped</h2>
        <p>Open the live links, then send a brief if you need similar work.</p>
      </div>
      <div className="project-list">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} onOpenImage={onOpenImage} />
        ))}
      </div>
    </section>
  );
}

function Process() {
  return (
    <section className="section" id="process">
      <div className="section-heading">
        <p className="eyebrow">How I work</p>
        <h2>A simple freelance process</h2>
      </div>
      <div className="process-grid">
        {process.map((item) => (
          <article className="card" key={item.step}>
            <p className="step">{item.step}</p>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="section about" id="about">
      <div className="about-intro">
        <img src={profile.photo} alt="Pankaj Sharma" />
        <div className="section-heading">
          <p className="eyebrow">About</p>
          <h2>A full-stack engineer for practical product work</h2>
          <a className="button primary" href={profile.resume} download="Pankaj-Sharma-Resume.pdf">
            Download resume
          </a>
        </div>
      </div>
      <div className="about-grid">
        <p>
          I work across frontend, backend, and product features: dashboards, imports,
          campaigns, reports, CRMs, short-link apps, WordPress plugins, and desktop
          apps. Most of my work is software that staff and customers use every day.
        </p>
        <p>
          If you need a website, an internal tool, a plugin, or a desktop app, I can
          take it from scope to handover. I am available for full-time freelance work
          and can start with a short brief.
        </p>
      </div>
      <div className="tags skills">
        {skills.map((skill) => (
          <span key={skill}>{skill}</span>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    details: "",
  });

  function update(field) {
    return (event) => setForm((current) => ({ ...current, [field]: event.target.value }));
  }

  function send(channel) {
    const brief = buildBrief(form);
    if (channel === "whatsapp") {
      window.open(`${profile.whatsapp}?text=${encodeURIComponent(brief)}`, "_blank", "noreferrer");
      return;
    }
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent("Freelance project brief")}&body=${encodeURIComponent(brief)}`;
  }

  return (
    <section className="section contact" id="contact">
      <div className="contact-layout">
        <div className="contact-copy">
          <p className="contact-kicker">// contact</p>
          <h2>{profile.contactHeadline}</h2>
          <p>{profile.contactLede}</p>
          <p className="availability-pill">
            <span aria-hidden="true" />
            Available for full-time freelance work
          </p>
          <form
            className="brief-form"
            onSubmit={(event) => {
              event.preventDefault();
              send("email");
            }}
          >
            <label>
              Your name
              <input
                value={form.name}
                onChange={update("name")}
                name="name"
                autoComplete="name"
                placeholder="Your name"
                required
              />
            </label>
            <label>
              Your email
              <input
                value={form.email}
                onChange={update("email")}
                name="email"
                type="email"
                autoComplete="email"
                placeholder="you@company.com"
                required
              />
            </label>
            <label>
              What are you building?
              <textarea
                value={form.details}
                onChange={update("details")}
                name="details"
                rows="5"
                required
                placeholder="A few lines about the product, users, and must-have features"
              />
            </label>
            <div className="brief-actions">
              <button className="button primary" type="submit">
                Send message →
              </button>
              <button
                className="button ghost light"
                type="button"
                onClick={(event) => {
                  if (!event.currentTarget.form.reportValidity()) return;
                  send("whatsapp");
                }}
              >
                Send on WhatsApp
              </button>
            </div>
          </form>
        </div>
        <aside className="direct-channels">
          <h3>Direct channels</h3>
          <a href={`mailto:${profile.email}`}>
            <strong>{profile.email}</strong>
            <span>Email</span>
          </a>
          <a href={profile.whatsapp} target="_blank" rel="noreferrer">
            <strong>{profile.phone}</strong>
            <span>WhatsApp</span>
          </a>
          <a href={profile.phoneHref}>
            <strong>{profile.phone}</strong>
            <span>Phone</span>
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer">
            <strong>Pankaj Sharma</strong>
            <span>LinkedIn</span>
          </a>
          <p className="call-note">
            Prefer a call? Send a brief and I will reply with a time. Email or WhatsApp works best.
          </p>
        </aside>
      </div>
    </section>
  );
}

export default function App() {
  const [lightbox, setLightbox] = useState(null);
  const [contactInView, setContactInView] = useState(false);

  useEffect(() => {
    function syncHash() {
      const id = window.location.hash.replace("#", "");
      if (id) scrollToId(id, "auto");
    }

    syncHash();
    window.addEventListener("hashchange", syncHash);
    return () => window.removeEventListener("hashchange", syncHash);
  }, []);

  useEffect(() => {
    const contact = document.getElementById("contact");
    if (!contact) return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => setContactInView(entry.isIntersecting),
      { threshold: 0.18 },
    );
    observer.observe(contact);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <Header />
      <main>
        <Hero />
        <Proof />
        <Work onOpenImage={setLightbox} />
        <Services />
        <Process />
        <About />
        <Contact />
      </main>
      <footer className="site-footer">
        <div className="footer-brand">
          <strong>{profile.name}</strong>
          <p>{profile.role}. Building web apps, dashboards, websites, WordPress products, and desktop tools.</p>
          <a className="text-link" href="#contact" onClick={scrollToContact}>
            Book a call →
          </a>
        </div>
        <div>
          <h3>Navigate</h3>
          <a href="#work">Work</a>
          <a href="#services">Services</a>
          <a href="#about">About</a>
          <a href="#contact" onClick={scrollToContact}>
            Contact
          </a>
          <a href={profile.resume} download="Pankaj-Sharma-Resume.pdf">
            Download resume
          </a>
        </div>
        <div>
          <h3>Elsewhere</h3>
          <a href={`mailto:${profile.email}`}>Email</a>
          <a href={profile.whatsapp} target="_blank" rel="noreferrer">
            WhatsApp
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
        </div>
        <p className="footer-copy">© 2026 {profile.name}. All rights reserved.</p>
      </footer>
      {!contactInView && (
        <div className="mobile-cta">
          <a className="button primary" href="#contact" onClick={scrollToContact}>
            Book a call
          </a>
          <a className="button ghost" href={profile.whatsapp} target="_blank" rel="noreferrer">
            WhatsApp
          </a>
        </div>
      )}
      <Lightbox image={lightbox} onClose={() => setLightbox(null)} />
    </>
  );
}
