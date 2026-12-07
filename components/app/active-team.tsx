"use client";

import { useEffect, useSyncExternalStore } from "react";

/**
 * Which team the app shell's navigation points at. Team pages carry the id in the URL; the tactic
 * editor, match plan and publish pages don't, so they report it with <RememberTeam>. The last team
 * is kept in a cookie so a fresh page load starts on the same team.
 */
let current: string | null = null;
const listeners = new Set<() => void>();

export function setActiveTeam(id: string) {
  if (id === current) return;
  current = id;
  document.cookie = `tl-team=${id}; path=/; max-age=31536000; samesite=lax`;
  listeners.forEach((l) => l());
}

export function useActiveTeam(fallback: string | null): string | null {
  return useSyncExternalStore(
    (cb) => {
      listeners.add(cb);
      return () => listeners.delete(cb);
    },
    () => current ?? fallback,
    () => fallback,
  );
}

export function RememberTeam({ id }: { id: string }) {
  useEffect(() => setActiveTeam(id), [id]);
  return null;
}
