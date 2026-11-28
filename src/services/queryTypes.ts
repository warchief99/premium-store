
export type SortOrder = "asc" | "desc";

export type FilterValue =
  | string
  | number
  | boolean
  | string[]
  | number[]
  | null
  | undefined;

export interface PaginationParams {
  page?: number;
  limit?: number;
}

export interface SearchParams {
  search?: string;
  searchFields?: string[];
}

export interface SortParams<T extends string = string> {
  sortBy?: T;
  order?: SortOrder;
}

export interface QueryParams<T extends string = string>
  extends PaginationParams,
    SearchParams,
    SortParams<T> {
  filters?: Record<string, FilterValue>;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface DummyJsonResponse<T> {
  products: T[];
  total: number;
  skip: number;
  limit: number;
}
