
import type { QueryParams } from "./queryTypes";

export function buildQueryString<T extends string>(
  params: QueryParams<T>,
): string {
  const searchParams = new URLSearchParams();

  const page = params.page ?? 1;
  const limit = params.limit ?? 12;

  searchParams.set("limit", String(limit));
  searchParams.set("skip", String((page - 1) * limit));

  if (params.search?.trim()) {
    searchParams.set("q", params.search.trim());
  }

  if (params.sortBy) {
    searchParams.set("sortBy", params.sortBy);
  }

  if (params.order) {
    searchParams.set("order", params.order);
  }

  return searchParams.toString();
}
