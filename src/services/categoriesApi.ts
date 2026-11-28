
import { baseApi } from "./api";

export interface Category {
  slug: string;
  name: string;
  url: string;
}

export const categoriesApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getCategories: builder.query<Category[], void>({
      query: () => "products/categories",

      providesTags: [{ type: "Category", id: "LIST" }],
    }),

    getCategoryBySlug: builder.query<Category, string>({
      query: (slug) => `products/category/${encodeURIComponent(slug)}`,

      transformResponse: (
        _response: unknown,
        _meta,
        slug,
      ) => ({
        slug,
        name: slug,
        url: `https://dummyjson.com/products/category/${encodeURIComponent(slug)}`,
      }),
    }),
  }),

  overrideExisting: false,
});

export const {
  useGetCategoriesQuery,
  useGetCategoryBySlugQuery,
} = categoriesApi;
