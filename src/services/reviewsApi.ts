import { baseApi } from "./api";
import { buildQueryString } from "./queryBuilder";

import type {
  QueryParams,
  PaginatedResponse,
} from "./queryTypes";

export interface Review {
  id: number;
  productId: number;
  userId: number;
  rating: number;
  comment: string;
  status: "pending" | "approved" | "rejected";
  createdAt: string;
}

type ReviewSortFields = "rating" | "createdAt";

export type ReviewQuery = QueryParams<ReviewSortFields>;

export const reviewsApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getReviews: builder.query<
      PaginatedResponse<Review>,
      ReviewQuery
    >({
      query: (params) => `reviews?${buildQueryString(params)}`,
      providesTags: [{ type: "Review", id: "LIST" }],
    }),

    createReview: builder.mutation<
      Review,
      Pick<Review, "productId" | "rating" | "comment">
    >({
      query: (body) => ({
        url: "reviews",
        method: "POST",
        body,
      }),
      invalidatesTags: [{ type: "Review", id: "LIST" }],
    }),

    updateReviewStatus: builder.mutation<
      Review,
      { id: number; status: Review["status"] }
    >({
      query: ({ id, status }) => ({
        url: `reviews/${id}`,
        method: "PATCH",
        body: { status },
      }),
      invalidatesTags: [{ type: "Review", id: "LIST" }],
    }),
  }),
});

export const {
  useGetReviewsQuery,
  useCreateReviewMutation,
  useUpdateReviewStatusMutation,
} = reviewsApi;