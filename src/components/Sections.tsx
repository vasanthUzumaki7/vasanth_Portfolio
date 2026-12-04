import { useEffect, useState, type CSSProperties, type FormEvent } from "react";
import {
  ArrowDown, Briefcase, Download, ExternalLink, FolderOpen, GraduationCap, Mail, MapPin, MousePointerClick, Phone, Send, Sparkles,
} from "lucide-react";
import { about, emailjs, experience, profile, projects, skills, socials } from "../data/portfolio";
import { setState, useStore } from "../state";
import { GithubIcon, InstagramIcon, LinkedinIcon } from "./BrandIcons";

function useTyping(words: string[]) {
  const [text, setText] = useState("");
  useEffect(() => {
    let word = 0;
    let char = 0;
    let deleting = false;
    let timer: number;
    const tick = () => {
      const w = words[word];
      char += deleting ? -1 : 1;
      setText(w.slice(0, char));
      let delay = deleting ? 45 : 90;
      if (!deleting && char === w.length) { deleting = true; delay = 1600; }
      else if (deleting && char === 0) { deleting = false; word = (word + 1) % words.length; delay = 350; }
      timer = window.setTimeout(tick, delay);
    };
    timer = window.setTimeout(tick, 600);
    return () => clearTimeout(timer);
  }, [words]);
  return text;
}

export function Hero() {
  const typed = useTyping(profile.roles);
  return (
    <section className="section hero" id="home" data-section="0">
      <div className="panel hero-panel reveal">
        <p className="eyebrow">👋 Hello, I'm</p>
        <h1 className="hero-name">{profile.name}</h1>
        <h2 className="hero-role">
          <span>{typed}</span>
          <i className="caret" />
        </h2>
        <p className="hero-tagline">{profile.tagline}</p>
        <div className="hero-actions">
          <a className="btn btn-primary" href="#projects"><FolderOpen size={18} /> View My Work</a>
          <a className="btn btn-ghost" href={profile.resume} download><Download size={18} /> Download CV</a>
        </div>
        <div className="hero-meta">
          <span><MapPin size={15} /> {profile.location}</span>
          <span className="open-badge"><i /> Open to opportunities</span>
        </div>
      </div>
      <a className="scroll-hint" href="#about">
        <span className="mouse"><i /></span>
        Scroll to explore the room <ArrowDown size={15} />
      </a>
    </section>
  );
}

export function About() {
  return (
    <section className="section right" id="about" data-section="1">
      <div className="panel reveal">
        <p className="eyebrow">About me</p>
        <div className="about-stat">
          <strong>{profile.yearsExperience}+</strong>
          <span>Years of working experience as a Frontend Developer</span>
        </div>
        <p className="lead">{about.bio}</p>
        <ul className="pill-list">
          {about.highlights.map((h) => <li key={h}><Sparkles size={14} /> {h}</li>)}
        </ul>
        <h3 className="mini-title"><GraduationCap size={18} /> Education</h3>
        <div className="edu-list">
          {about.education.map((e) => (
            <div key={e.degree} className="edu">
              <span>{e.years}</span>
              <strong>{e.degree}</strong>
              <em>{e.place}</em>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Skills() {
  return (
    <section className="section" id="skills" data-section="2">
      <div className="panel reveal">
        <p className="eyebrow">Technical skills</p>
        <h2 className="title">Technologies I work with</h2>
        <p className="hint"><MousePointerClick size={15} /> Hover the floating orb in the room</p>
        <div className="skill-grid">
          {skills.map((s) => (
            <div className="skill" key={s.name} style={{ "--c": s.color, "--l": `${s.level}%` } as CSSProperties}>
              <div className="skill-top"><span>{s.name}</span><em>{s.level}%</em></div>
              <div className="bar"><i /></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Experience() {
  return (
    <section className="section right" id="experience" data-section="3">
      <div className="panel reveal">
        <p className="eyebrow">Work experience</p>
        <h2 className="title">From machines to code</h2>
        <ol className="timeline">
          {experience.map((e) => (
            <li key={e.role}>
              <span className="when">{e.period}</span>
              <strong><Briefcase size={15} /> {e.role}</strong>
              <em>{e.company} · {e.place}</em>
              <p>{e.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Projects() {
  return (
    <section className="section" id="projects" data-section="4">
      <div className="panel panel-wide reveal">
        <p className="eyebrow">Featured work</p>
        <h2 className="title">Projects</h2>
        <p className="hint"><MousePointerClick size={15} /> Click a frame on the wall — or a card below</p>
        <div className="project-list">
          {projects.map((p, i) => (
            <button key={p.title} className="project-card" onClick={() => setState({ project: i })}>
              <img src={p.image} alt="" loading="lazy" />
              <div>
                <span className="tag">{p.category}</span>
                <strong>{p.title}</strong>
                <em>{p.tech.join(" · ")}</em>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Contact() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const shadow = useStore((s) => s.shadow);

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    setStatus("sending");
    try {
      const res = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          service_id: emailjs.serviceId,
          template_id: emailjs.templateId,
          user_id: emailjs.publicKey,
          template_params: { ...data, from_name: data.name, from_email: data.email, reply_to: data.email },
        }),
      });
      if (!res.ok) throw new Error(await res.text());
      setStatus("sent");
      form.reset();
    } catch {
      setStatus("error");
    }
  };

  return (
    <section className="section right contact" id="contact" data-section="5">
      <div className="panel reveal">
        <p className="eyebrow">Contact me</p>
        <h2 className="title">Let's work together</h2>
        <div className="contact-info">
          <a href={`mailto:${profile.email}`}><Mail size={17} /> {profile.email}</a>
          <a href={`tel:${profile.phone.replace(/\s/g, "")}`}><Phone size={17} /> {profile.phone}</a>
          <span><MapPin size={17} /> {profile.location}</span>
        </div>
        <form className="contact-form" onSubmit={submit}>
          <div className="row">
            <input name="name" placeholder="Your name" required autoComplete="name" />
            <input name="email" type="email" placeholder="Your email" required autoComplete="email" />
          </div>
          <input name="subject" placeholder="Subject" required />
          <textarea name="message" placeholder="Your message" rows={4} required />
          <button className="btn btn-primary" disabled={status === "sending"}>
            <Send size={17} /> {status === "sending" ? "Sending…" : "Send Message"}
          </button>
          {status === "sent" && <p className="form-note ok">Message sent — I'll get back to you soon!</p>}
          {status === "error" && (
            <p className="form-note err">
              Couldn't send right now. Please email me directly at <a href={`mailto:${profile.email}`}>{profile.email}</a>.
            </p>
          )}
        </form>
        <div className="socials">
          <a href={socials.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><LinkedinIcon /></a>
          <a href={socials.github} target="_blank" rel="noreferrer" aria-label="GitHub"><GithubIcon /></a>
          <a href={socials.instagram} target="_blank" rel="noreferrer" aria-label="Instagram"><InstagramIcon /></a>
        </div>
      </div>
      <footer className="footer">
        <span>© {new Date().getFullYear()} Vasantha Kumar · Frontend Developer</span>
        <span className="secret">{shadow ? "⚔ Shadow Monarch mode active" : "psst… type “arise”"}</span>
      </footer>
    </section>
  );
}

export function ProjectLinks({ live, github }: { live?: string; github?: string }) {
  return (
    <div className="modal-links">
      {live && <a className="btn btn-primary" href={live} target="_blank" rel="noreferrer"><ExternalLink size={17} /> Live Demo</a>}
      {github && <a className="btn btn-ghost" href={github} target="_blank" rel="noreferrer"><GithubIcon /> Source Code</a>}
    </div>
  );
}
