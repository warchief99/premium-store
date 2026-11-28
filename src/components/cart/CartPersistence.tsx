
"use client";

import { useEffect, useState } from "react";

import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { hydrateCart } from "@/store/features/cart/cartSlice";

const CART_STORAGE_KEY = "NOVA_CART";

export default function CartPersistence() {
  const dispatch = useAppDispatch();

  const items = useAppSelector((state) => state.cart.items);

  const [hydrated, setHydrated] = useState(false);

  // خواندن اطلاعات سبد خرید هنگام بارگذاری
  useEffect(() => {
    try {
      const storedCart = localStorage.getItem(CART_STORAGE_KEY);

      if (storedCart) {
        const parsedCart = JSON.parse(storedCart);

        const validItems = Array.isArray(parsedCart)
          ? parsedCart.filter(
              (item) =>
                item?.product?.id &&
                Number.isInteger(item.quantity) &&
                item.quantity > 0
            )
          : [];

        dispatch(hydrateCart(validItems));
      }
    } catch (error) {
      console.error("Failed to load cart:", error);
      localStorage.removeItem(CART_STORAGE_KEY);
    } finally {
      setHydrated(true);
    }
  }, [dispatch]);

  // ذخیره اطلاعات بعد از بارگذاری اولیه
  useEffect(() => {
    if (!hydrated) return;

    try {
      localStorage.setItem(
        CART_STORAGE_KEY,
        JSON.stringify(items)
      );
    } catch (error) {
      console.error("Failed to save cart:", error);
    }
  }, [items, hydrated]);

  return null;
}
