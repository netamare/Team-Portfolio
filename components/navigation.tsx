"use client";
import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
const links = [{ href: "#about", label: "About" }, { href: "#expertise", label: "Expertise" }, { href: "#work", label: "Work" }, { href: "#team", label: "Team" }, { href: "#contact", label: "Contact" }];
export function Navigation() {
  const [open, setOpen] = useState(false);
  return <header className="nav-shell"><nav className="nav content-width" aria-label="Main navigation"><a href="#home" className="brand" aria-label="AderaTech home"><span className="brand-mark"><i /><i /><i /><i /></span><span>Adera<span className="brand-light">Tech</span><span className="brand-dot">.</span></span></a><div className="nav-links">{links.map(link => <a key={link.href} href={link.href}>{link.label}</a>)}</div><a className="nav-cta" href="#contact">Let’s talk <ArrowUpRight size={14} /></a><button aria-label={open ? "Close navigation" : "Open navigation"} aria-expanded={open} className="menu-toggle" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button></nav>{open && <div className="mobile-nav">{links.map(link => <a key={link.href} href={link.href} onClick={() => setOpen(false)}>{link.label}</a>)}<a className="mobile-nav-cta" href="#contact" onClick={() => setOpen(false)}>Let’s talk <ArrowUpRight size={14} /></a></div>}</header>;
}
