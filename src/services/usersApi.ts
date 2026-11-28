import { baseApi } from "@/services/api";

export interface User {
  id: number;
  firstName: string;
  lastName: string;
  maidenName: string;
  age: number;
  gender: string;
  email: string;
  phone: string;
  username: string;
  image: string;
  birthDate: string;
  role: string;
  address: {
    address: string;
    city: string;
    state: string;
    country: string;
  };
  company: {
    name: string;
    title: string;
    department: string;
  };
}

export interface UsersResponse {
  users: User[];
  total: number;
  skip: number;
  limit: number;
}

export interface UsersQueryParams {
  page?: number;
  limit?: number;
  search?: string;
}

export const usersApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getUsers: builder.query<UsersResponse, UsersQueryParams>({
      query: ({ page = 1, limit = 10, search = "" }) => {
        const skip = (page - 1) * limit;

        const params = new URLSearchParams({
          limit: String(limit),
          skip: String(skip),
        });

        if (search.trim()) {
          params.set("q", search.trim());

          return `users/search?${params.toString()}`;
        }

        return `users?${params.toString()}`;
      },
    }),

    getUserById: builder.query<User, number>({
      query: (id) => `users/${id}`,
    }),
  }),
  overrideExisting: false,
});

export const {
  useGetUsersQuery,
  useGetUserByIdQuery,
} = usersApi;