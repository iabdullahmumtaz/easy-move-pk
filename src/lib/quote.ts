import { CACHE_DAY, memoryCache } from "./memory-cache";
import { company } from "../data/site";

export type QuoteDraft = {
  name: string;
  phone: string;
  email: string;
  from: string;
  to: string;
  date: string;
  service: string;
  property: string;
  details: string;
};

export type StoredQuote = QuoteDraft & {
  id: string;
  savedAt: string;
};

const DRAFT_KEY = "quote-draft";
const HISTORY_KEY = "quote-history";

export function readQuoteDraft() {
  return memoryCache.peek<QuoteDraft>(DRAFT_KEY);
}

export function saveQuoteDraft(draft: QuoteDraft) {
  memoryCache.set(DRAFT_KEY, draft, CACHE_DAY);
}

export function clearQuoteDraft() {
  memoryCache.delete(DRAFT_KEY);
}

export function saveQuote(draft: QuoteDraft) {
  const quote: StoredQuote = {
    ...draft,
    id: crypto.randomUUID(),
    savedAt: new Date().toISOString(),
  };
  const history = memoryCache.peek<StoredQuote[]>(HISTORY_KEY) ?? [];
  memoryCache.set(HISTORY_KEY, [quote, ...history].slice(0, 5), CACHE_DAY * 30);
  return quote;
}

export function readQuoteHistory() {
  return memoryCache.peek<StoredQuote[]>(HISTORY_KEY) ?? [];
}

export function whatsappLink(quote: QuoteDraft) {
  const lines = [
    "Hello Easy Move PK, I would like a moving quote.",
    `Name: ${quote.name}`,
    `Phone: ${quote.phone}`,
    quote.email ? `Email: ${quote.email}` : "",
    `Moving from: ${quote.from}`,
    `Moving to: ${quote.to}`,
    quote.date ? `Date: ${quote.date}` : "",
    `Service: ${quote.service}`,
    quote.property ? `Property: ${quote.property}` : "",
    quote.details ? `Details: ${quote.details}` : "",
  ].filter(Boolean);
  return `https://wa.me/${company.whatsapp}?text=${encodeURIComponent(lines.join("\n"))}`;
}
