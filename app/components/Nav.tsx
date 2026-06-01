"use client";
import { useState, useEffect } from "react";

const links = [
  { href:"#home", label:"Home" },
  { href:"#about", label:"About" },
  { href:"#work", label:"Work" },
  { href:"#content", label:"Content" },
  { href:"#music", label:"Music" },
  { href:"#contact", label:"Contact" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) setActive(e.target.id); });
    }, { threshold: 0.35 });
    links.forEach(({ href }) => {
      const el = document.querySelector(href);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  return (
    <>
      <nav>
        <a href="#home" className="nav-logo">Neil<span>.</span></a>
        <ul className="nav-links">
          {links.map(({ href, label }) => (
            <li key={href}><a href={href} className={active === href.slice(1) ? "active" : ""} onClick={() => setOpen(false)}>{label}</a></li>
          ))}
        </ul>
        <button className={`nav-hamburger${open?" open":""}`} onClick={() => setOpen(o => !o)} aria-label="Menu">
          <span /><span /><span />
        </button>
      </nav>

      <div className={`nav-drawer${open?" open":""}`}>
        <ul>
          {links.map(({ href, label }) => (
            <li key={href}><a href={href} onClick={() => setOpen(false)}>{label}</a></li>
          ))}
        </ul>
      </div>
    </>
  );
}
