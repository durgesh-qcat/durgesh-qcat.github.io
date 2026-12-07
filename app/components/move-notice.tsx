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
        <p className="move-notice-details">
          This website is no longer updated. <a href={newSite + path}>See my new website.</a>
        </p>
      </div>
    </aside>
  );
}
