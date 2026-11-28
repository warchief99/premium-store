
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const baseApi = createApi({
  reducerPath: "api",

  baseQuery: fetchBaseQuery({
    baseUrl: "https://dummyjson.com/",
  }),

  tagTypes: [
    "Product",
    "Category",
    "User",
    "Order",
    "Cart",
    "Favorite",
    "Review",
  ],

  endpoints: () => ({}),
});
