import { useEffect, useState } from "react";
import { memoryCache, type CacheSnapshot } from "../lib/memory-cache";

export function CacheMeter() {
  const [stats, setStats] = useState<CacheSnapshot>(() => memoryCache.snapshot());

  useEffect(() => memoryCache.subscribe(() => setStats(memoryCache.snapshot())), []);

  return (
    <details className="rounded-2xl border border-dashed border-line bg-cream px-4 py-3 text-sm text-copy">
      <summary className="cursor-pointer font-semibold text-navy">Browser memory cache</summary>
      <p className="mt-2">
        Quote drafts and page content stay in an in-memory cache on this device, with a copy in local storage so a
        refresh does not wipe them.
      </p>
      <dl className="mt-3 grid grid-cols-3 gap-2 text-center">
        <div className="rounded-xl bg-white px-2 py-2">
          <dt className="text-[11px] tracking-wide uppercase">Entries</dt>
          <dd className="font-display text-xl font-extrabold text-navy">{stats.entries}</dd>
        </div>
        <div className="rounded-xl bg-white px-2 py-2">
          <dt className="text-[11px] tracking-wide uppercase">Hits</dt>
          <dd className="font-display text-xl font-extrabold text-navy">{stats.hits}</dd>
        </div>
        <div className="rounded-xl bg-white px-2 py-2">
          <dt className="text-[11px] tracking-wide uppercase">Misses</dt>
          <dd className="font-display text-xl font-extrabold text-navy">{stats.misses}</dd>
        </div>
      </dl>
      {stats.keys.length > 0 ? (
        <p className="mt-2 break-all text-xs">Keys: {stats.keys.join(", ")}</p>
      ) : null}
    </details>
  );
}
