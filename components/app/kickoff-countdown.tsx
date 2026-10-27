"use client";

import { useEffect, useState } from "react";
import { kickoffCountdown } from "@/lib/domain/plan-status";

/** Relative kickoff time. Rendered after mount only, since server and browser clocks differ (hydration-safe). */
export function KickoffCountdown({ kickoffAt, className }: { kickoffAt: string; className?: string }) {
  const [text, setText] = useState<string | null>(null);
  useEffect(() => {
    const tick = () => setText(kickoffCountdown(kickoffAt));
    tick();
    const id = setInterval(tick, 60_000);
    return () => clearInterval(id);
  }, [kickoffAt]);
  return text ? <span className={className}>{text}</span> : null;
}
