import { baseApi } from "./api";

export interface Favorite {
  id: number;
  productId: number;
  createdAt: string;
}

export const favoritesApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getFavorites: builder.query<Favorite[], void>({
      query: () => "favorites",
      providesTags: ["Favorite"],
    }),

    addFavorite: builder.mutation<Favorite, number>({
      query: (productId) => ({
        url: "favorites",
        method: "POST",
        body: { productId },
      }),
      invalidatesTags: ["Favorite"],
    }),

    removeFavorite: builder.mutation<void, number>({
      query: (productId) => ({
        url: `favorites/${productId}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Favorite"],
    }),
  }),
});

export const {
  useGetFavoritesQuery,
  useAddFavoriteMutation,
  useRemoveFavoriteMutation,
} = favoritesApi;