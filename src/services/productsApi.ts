
import { baseApi } from "./api";
import { buildQueryString } from "./queryBuilder";

import type {
  DummyJsonResponse,
  QueryParams,
} from "./queryTypes";

export interface Product {
  id: number;
  title: string;
  description: string;
  category: string;
  price: number;
  discountPercentage: number;
  rating: number;
  stock: number;
  brand?: string;
  thumbnail: string;
  images: string[];
  tags: string[];
  sku: string;
  meta: {
    createdAt: string;
    updatedAt: string;
    barcode: string;
    qrCode: string;
  };
}

export type ProductSortFields =
  | "id"
  | "title"
  | "price"
  | "rating"
  | "stock";
export interface ProductsQueryParams
  extends QueryParams<ProductSortFields> {
  category?: string;
}

export interface ProductsResponse
  extends DummyJsonResponse<Product> {}

export const productsApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getProducts: builder.query<
      ProductsResponse,
      ProductsQueryParams
    >({
      query: (params) => {
        const queryString = buildQueryString(params);

        const category = params.category;

        const endpoint = params.search?.trim()
          ? "products/search"
          : category
            ? `products/category/${encodeURIComponent(category)}`
            : "products";

        return `${endpoint}?${queryString}`;
      },

      providesTags: (result) =>
        result
          ? [
              ...result.products.map(({ id }) => ({
                type: "Product" as const,
                id,
              })),
              { type: "Product" as const, id: "LIST" },
            ]
          : [{ type: "Product", id: "LIST" }],
    }),

    getProductById: builder.query<Product, number>({
      query: (id) => `products/${id}`,

      providesTags: (_result, _error, id) => [
        { type: "Product", id },
      ],
    }),

    searchProducts: builder.query<
      ProductsResponse,
      { search: string; page?: number; limit?: number }
    >({
      query: ({ search, page = 1, limit = 12 }) => {
        const skip = (page - 1) * limit;

        const params = new URLSearchParams({
          q: search,
          limit: String(limit),
          skip: String(skip),
        });

        return `products/search?${params.toString()}`;
      },

      providesTags: [{ type: "Product", id: "SEARCH" }],
    }),

    getProductsByCategory: builder.query<
      ProductsResponse,
      { category: string; page?: number; limit?: number }
    >({
      query: ({ category, page = 1, limit = 12 }) => {
        const skip = (page - 1) * limit;

        const params = new URLSearchParams({
          limit: String(limit),
          skip: String(skip),
        });

        return `products/category/${encodeURIComponent(category)}?${params.toString()}`;
      },

      providesTags: [{ type: "Product", id: "CATEGORY" }],
    }),
  }),

  overrideExisting: false,
});

export const {
  useGetProductsQuery,
  useGetProductByIdQuery,
  useSearchProductsQuery,
  useGetProductsByCategoryQuery,
} = productsApi;
