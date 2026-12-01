type Entry = { value: unknown; expires: number };

export type CacheSnapshot = {
  entries: number;
  hits: number;
  misses: number;
  keys: string[];
};

const STORAGE_KEY = "easymove.memory-cache.v1";

class MemoryCache {
  private store = new Map<string, Entry>();
  private listeners = new Set<() => void>();
  hits = 0;
  misses = 0;

  constructor() {
    this.hydrate();
  }

  subscribe(listener: () => void) {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  snapshot(): CacheSnapshot {
    this.prune();
    return {
      entries: this.store.size,
      hits: this.hits,
      misses: this.misses,
      keys: [...this.store.keys()],
    };
  }

  peek<T>(key: string): T | undefined {
    const entry = this.store.get(key);
    if (!entry) return undefined;
    if (entry.expires <= Date.now()) {
      this.store.delete(key);
      this.persist();
      return undefined;
    }
    return entry.value as T;
  }

  get<T>(key: string): T | undefined {
    const value = this.peek<T>(key);
    if (value === undefined) this.misses += 1;
    else this.hits += 1;
    return value;
  }

  set<T>(key: string, value: T, ttlMs: number) {
    const safe = JSON.parse(JSON.stringify(value)) as T;
    this.store.set(key, { value: safe, expires: Date.now() + ttlMs });
    this.persist();
    this.emit();
  }

  remember<T>(key: string, factory: () => T, ttlMs: number): T {
    const existing = this.peek<T>(key);
    if (existing !== undefined) {
      this.hits += 1;
      return existing;
    }
    this.misses += 1;
    const value = factory();
    this.set(key, value, ttlMs);
    return this.peek<T>(key) ?? value;
  }

  delete(key: string) {
    this.store.delete(key);
    this.persist();
    this.emit();
  }

  private emit() {
    for (const listener of this.listeners) listener();
  }

  private prune() {
    const now = Date.now();
    let changed = false;
    for (const [key, entry] of this.store) {
      if (entry.expires <= now) {
        this.store.delete(key);
        changed = true;
      }
    }
    if (changed) this.persist();
  }

  private hydrate() {
    if (typeof localStorage === "undefined") return;
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw) as Record<string, Entry>;
      const now = Date.now();
      for (const [key, entry] of Object.entries(parsed)) {
        if (entry && typeof entry.expires === "number" && entry.expires > now) {
          this.store.set(key, entry);
        }
      }
    } catch {
      /* Ignore a broken or blocked store. */
    }
  }

  private persist() {
    if (typeof localStorage === "undefined") return;
    try {
      const data: Record<string, Entry> = {};
      for (const [key, entry] of this.store) data[key] = entry;
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {
      /* Private mode or a full disk should not break the page. */
    }
  }
}

export const memoryCache = new MemoryCache();
export const CACHE_DAY = 1000 * 60 * 60 * 24;
