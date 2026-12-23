"use client";
import { useSyncExternalStore } from "react";
import type { Title } from "./types";

const KEY = "cinefy-watchlist";
const EMPTY: Title[] = [];
let cache: Title[] | null = null;
const listeners = new Set<() => void>();

function read(): Title[] {
  if (cache) return cache;
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) ?? "[]");
    cache = Array.isArray(saved) ? saved : [];
  } catch {
    cache = [];
  }
  return cache;
}

function write(next: Title[]) {
  cache = next;
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    // Private mode: the list still works until the tab is closed.
  }
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  const onStorage = (e: StorageEvent) => {
    if (e.key !== KEY) return;
    cache = null;
    listener();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

const same = (a: Title, b: Title) => a.id === b.id && a.kind === b.kind;

export function useWatchlist() {
  const items = useSyncExternalStore(subscribe, read, () => EMPTY);
  return {
    items,
    has: (t: Title) => items.some((i) => same(i, t)),
    toggle: (t: Title) => {
      if (items.some((i) => same(i, t))) {
        write(items.filter((i) => !same(i, t)));
        return;
      }
      const { id, kind, title, date, rating, poster, backdrop } = t;
      write([
        { id, kind, title, date, rating, poster, backdrop, overview: "" },
        ...items,
      ]);
    },
  };
}
