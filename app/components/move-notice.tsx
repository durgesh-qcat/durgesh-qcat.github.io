"use client";

import { usePathname } from "next/navigation";

const newSite = "https://durgeshcats661-collab.github.io";

export function MoveNotice() {
  const pathname = usePathname();
  const path = ["/_not-found", "/404"].includes(pathname.replace(/\/$/, "")) ? "/" : pathname;

  return (
    <aside className="move-notice" aria-labelledby="move-notice-title">
      <div>
        <p id="move-notice-title">My website has moved.</p>
        <a href={newSite + path}>Visit my new website</a>
      </div>
    </aside>
  );
}
