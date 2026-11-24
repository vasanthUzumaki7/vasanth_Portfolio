import { useState } from "react";
import { Ghost, Menu, X } from "lucide-react";
import { sections } from "../data/portfolio";
import { setState, useStore } from "../state";

export default function Navbar() {
  const active = useStore((s) => s.section);
  const shadow = useStore((s) => s.shadow);
  const [open, setOpen] = useState(false);
  return (
    <header className="navbar">
      <a href="#home" className="logo" aria-label="Back to top">
        <span className="logo-mark">V</span>
        <span>VASANTH<b>.DEV</b></span>
      </a>
      <nav className={`nav-links ${open ? "open" : ""}`} aria-label="Main navigation">
        {sections.map((s, i) => (
          <a key={s.id} href={`#${s.id}`} className={active === i ? "active" : ""} onClick={() => setOpen(false)}>
            {s.label}
          </a>
        ))}
      </nav>
      <div className="nav-right">
        <button
          className={`shadow-toggle ${shadow ? "on" : ""}`}
          onClick={() => setState({ shadow: !shadow })}
          aria-pressed={shadow}
          title={shadow ? "Leave Shadow mode" : "Enter Shadow mode"}
        >
          <Ghost size={17} />
          <span>{shadow ? "Shadow" : "Arise"}</span>
        </button>
        <button className="menu-btn" onClick={() => setOpen(!open)} aria-label="Toggle menu" aria-expanded={open}>
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
    </header>
  );
}
