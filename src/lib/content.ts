import { useQuery } from "@tanstack/react-query";
import { siteContent, type SiteContent } from "../data/site";
import { CACHE_DAY, memoryCache } from "./memory-cache";

export function useContent(): SiteContent {
  const query = useQuery({
    queryKey: ["site-content", "v3"],
    queryFn: () => memoryCache.remember("content.site.v3", () => siteContent, CACHE_DAY),
    initialData: siteContent,
    staleTime: CACHE_DAY,
  });
  return query.data ?? siteContent;
}
