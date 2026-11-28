import { baseApi } from "./api";
import { buildQueryString } from "./queryBuilder";

import type {
  QueryParams,
  PaginatedResponse,
} from "./queryTypes";

export interface Order {
  id: number;
  orderNumber: string;
  userId: number;
  totalPrice: number;
  status: "pending" | "processing" | "completed" | "cancelled";
  createdAt: string;
}

type OrderSortFields =
  | "createdAt"
  | "totalPrice"
  | "status";

export type OrderQuery = QueryParams<OrderSortFields>;

export const ordersApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getOrders: builder.query<
      PaginatedResponse<Order>,
      OrderQuery
    >({
      query: (params) => `orders?${buildQueryString(params)}`,
      providesTags: (result) =>
        result
          ? [
              ...result.data.map(({ id }) => ({
                type: "Order" as const,
                id,
              })),
              { type: "Order" as const, id: "LIST" },
            ]
          : [{ type: "Order", id: "LIST" }],
    }),

    getOrderById: builder.query<Order, number>({
      query: (id) => `orders/${id}`,
      providesTags: (_result, _error, id) => [
        { type: "Order", id },
      ],
    }),

    updateOrderStatus: builder.mutation<
      Order,
      { id: number; status: Order["status"] }
    >({
      query: ({ id, status }) => ({
        url: `orders/${id}`,
        method: "PATCH",
        body: { status },
      }),
      invalidatesTags: (_result, _error, { id }) => [
        { type: "Order", id },
        { type: "Order", id: "LIST" },
      ],
    }),
  }),
});

export const {
  useGetOrdersQuery,
  useGetOrderByIdQuery,
  useUpdateOrderStatusMutation,
} = ordersApi;