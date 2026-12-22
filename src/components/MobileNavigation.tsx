"use client";

import { Menu } from "lucide-react";
import { useRef } from "react";

export default function MobileNavigation({ links }: { links: readonly (readonly [string, string])[] }) {
  const menu = useRef<HTMLDetailsElement>(null);
  const summary = useRef<HTMLElement>(null);
  const close = () => {
    if (menu.current) menu.current.open = false;
  };

  return (
    <details ref={menu} className="mobile-nav" onKeyDown={(event) => {
      if (event.key === "Escape" && menu.current?.open) {
        close();
        summary.current?.focus();
      }
    }}>
      <summary ref={summary}><Menu size={19} aria-hidden="true" /> Menu</summary>
      <nav aria-label="Mobile navigation">
        {links.map(([href, label]) => <a href={href} key={href} onClick={close}>{label}</a>)}
      </nav>
    </details>
  );
}
