import { useEffect, useRef, useState } from "react";
import { useProgress } from "@react-three/drei";
import { CheckCircle2, X } from "lucide-react";
import { projects } from "../data/portfolio";
import { getState, setState, useStore } from "../state";
import { ProjectLinks } from "./Sections";

export function Loader() {
  const { progress, active } = useProgress();
  const [gone, setGone] = useState(false);
  const done = !active && progress >= 100;
  useEffect(() => {
    if (!done) return;
    const t = setTimeout(() => setGone(true), 900);
    return () => clearTimeout(t);
  }, [done]);
  if (gone) return null;
  return (
    <div className={`loader ${done ? "done" : ""}`} aria-live="polite">
      <div className="loader-ring" />
      <strong>{Math.round(progress)}%</strong>
      <span>Setting up the room…</span>
    </div>
  );
}

export function ProjectModal() {
  const index = useStore((s) => s.project);
  const close = () => setState({ project: null });
  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index]);
  if (index === null) return null;
  const p = projects[index];
  return (
    <div className="modal-backdrop" onClick={close}>
      <div className="modal" role="dialog" aria-modal="true" aria-label={p.title} onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={close} aria-label="Close"><X size={20} /></button>
        <img src={p.image} alt={`${p.title} screenshot`} />
        <div className="modal-body">
          <span className="tag">{p.category}</span>
          <h3>{p.title}</h3>
          <p>{p.description}</p>
          <ul>
            {p.features.map((f) => <li key={f}><CheckCircle2 size={16} /> {f}</li>)}
          </ul>
          <div className="chips">{p.tech.map((t) => <span key={t}>{t}</span>)}</div>
          <ProjectLinks live={p.live} github={p.github} />
        </div>
      </div>
    </div>
  );
}

/** "ARISE" flash when Shadow mode switches on + secret keyword listener. */
export function ShadowFx() {
  const shadow = useStore((s) => s.shadow);
  const [flash, setFlash] = useState(0);
  const prev = useRef(shadow);

  useEffect(() => {
    document.documentElement.dataset.mode = shadow ? "shadow" : "normal";
    if (shadow && !prev.current) setFlash((n) => n + 1);
    prev.current = shadow;
  }, [shadow]);

  useEffect(() => {
    let buffer = "";
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      if (target.closest("input, textarea")) return;
      buffer = (buffer + e.key.toLowerCase()).slice(-5);
      if (buffer === "arise") setState({ shadow: !getState().shadow });
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  if (!flash) return null;
  return (
    <div className="arise" key={flash} aria-hidden="true">
      <span>ARISE</span>
      <small>Shadow Monarch mode unlocked</small>
    </div>
  );
}
