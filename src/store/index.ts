
import { configureStore } from "@reduxjs/toolkit";

import cartReducer from "./features/cart/cartSlice";
import { baseApi } from "@/services/api";

export const makeStore = () => {
  return configureStore({
    reducer: {
      cart: cartReducer,
      [baseApi.reducerPath]: baseApi.reducer,
    },

    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware().concat(baseApi.middleware),

    devTools: process.env.NODE_ENV !== "production",
  });
};

export type AppStore = ReturnType<typeof makeStore>;

export type RootState = ReturnType<AppStore["getState"]>;

export type AppDispatch = AppStore["dispatch"];
