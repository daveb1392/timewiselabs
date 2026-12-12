"use client";

import { Menu, X } from "lucide-react";
import { useState } from "react";

export function MobileMenu({label, children}: {label: string; children: React.ReactNode}) {
  const [open, setOpen] = useState(false);
  return (
    <div className="lg:hidden" onKeyDown={e => {if (e.key === "Escape") setOpen(false)}}>
      <button aria-label={label} aria-expanded={open} onClick={() => setOpen(!open)}>
        {open ? <X /> : <Menu />}
      </button>
      {open && <nav className="menu-panel" onClick={() => setOpen(false)}>{children}</nav>}
    </div>
  );
}
