import { baseApi } from "./api";
import { buildQueryString } from "./queryBuilder";

import type {
  QueryParams,
  PaginatedResponse,
} from "./queryTypes";

export interface User {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  role: "admin" | "user" | "manager";
  status: "active" | "inactive" | "blocked";
  createdAt?: string;
}

type UserSortFields =
  | "firstName"
  | "lastName"
  | "email"
  | "createdAt";

export type UserQuery = QueryParams<UserSortFields>;

export const usersApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getUsers: builder.query<
      PaginatedResponse<User>,
      UserQuery
    >({
      query: (params) => `users?${buildQueryString(params)}`,
      providesTags: (result) =>
        result
          ? [
              ...result.data.map(({ id }) => ({
                type: "User" as const,
                id,
              })),
              { type: "User" as const, id: "LIST" },
            ]
          : [{ type: "User", id: "LIST" }],
    }),

    getUserById: builder.query<User, number>({
      query: (id) => `users/${id}`,
      providesTags: (_result, _error, id) => [
        { type: "User", id },
      ],
    }),

    updateUser: builder.mutation<
      User,
      { id: number; body: Partial<User> }
    >({
      query: ({ id, body }) => ({
        url: `users/${id}`,
        method: "PATCH",
        body,
      }),
      invalidatesTags: (_result, _error, { id }) => [
        { type: "User", id },
        { type: "User", id: "LIST" },
      ],
    }),

    deleteUser: builder.mutation<void, number>({
      query: (id) => ({
        url: `users/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: (_result, _error, id) => [
        { type: "User", id },
        { type: "User", id: "LIST" },
      ],
    }),
  }),
});

export const {
  useGetUsersQuery,
  useGetUserByIdQuery,
  useUpdateUserMutation,
  useDeleteUserMutation,
} = usersApi;