"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useRef, useState } from "react";

export function MobileNav() {
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const close = () => setOpen(false);

  return (
    <div className="mobile-nav" onKeyDown={(event) => {
      if (event.key === "Escape" && open) {
        event.stopPropagation();
        close();
        trigger.current?.focus();
      }
    }} onBlur={(event) => {
      if (!event.currentTarget.contains(event.relatedTarget)) close();
    }}>
      <button ref={trigger} className="icon-button" type="button" aria-label={open ? "Close navigation" : "Open navigation"} aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen(!open)}>
        {open ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
      </button>
      {open && (
        <nav id="mobile-navigation" className="mobile-nav-menu" aria-label="Mobile navigation">
          <Link href="/#work" onClick={close}>Work</Link>
          <Link href="/#activity" onClick={close}>Activity</Link>
          <Link href="/#experience" onClick={close}>Experience</Link>
          <a href="https://github.com/kushagra0210" target="_blank" rel="noopener noreferrer" onClick={close}>GitHub</a>
          <a href="/kushagra-saxena-resume.pdf" target="_blank" rel="noopener noreferrer" onClick={close}>Resume</a>
        </nav>
      )}
    </div>
  );
}
