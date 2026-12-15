"use client";
import { useCallback, useEffect, useRef, useState } from 'react';
import { safeGet, safeSet } from '../../storage/safeStorage';
const fallback = new Map<string, number>();
function remember(id: string, index: number) {
  fallback.set(id, index); safeSet(`wpmtest:passage:${id}:v1`, String(index));
}
export function claimPassage(id: string, count: number) {
  if (!count) return 0;
  const saved = safeGet(`wpmtest:passage:${id}:v1`);
  const last = saved === null ? fallback.get(id) ?? -1 : Number(saved);
  const next = Number.isInteger(last) && last >= -1 && last < count ? (last + 1) % count : 0;
  remember(id, next); return next;
}
export function useRotatingPassage(id: string, count: number) {
  const [index, setIndex] = useState(0);
  const claimed = useRef<string | null>(null);
  useEffect(() => {
    if (!count || claimed.current === id) return;
    claimed.current = id; setIndex(claimPassage(id, count));
  }, [id, count]);
  const next = useCallback(() => {
    if (!count) return;
    const value = (index + 1) % count;
    remember(id, value); setIndex(value);
  }, [id, count, index]);
  return [index, next] as const;
}
