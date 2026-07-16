"use client";

import React, {
  createContext,
  useContext,
  useReducer,
  useEffect,
  useCallback,
} from "react";

export type CartItem = {
  itemId: string;
  name: string;
  img: string;
  price: number;
  quantity: number;
  option: string;
};

type CartState = {
  items: CartItem[];
};

type CartAction =
  | { type: "ADD_ITEM"; payload: CartItem }
  | { type: "REMOVE_ITEM"; payload: { itemId: string; option: string } }
  | { type: "UPDATE_QTY"; payload: { itemId: string; option: string; delta: number } }
  | { type: "CLEAR_CART" }
  | { type: "INIT"; payload: CartItem[] };

const cartReducer = (state: CartState, action: CartAction): CartState => {
  switch (action.type) {
    case "INIT":
      return { items: action.payload };

    case "ADD_ITEM": {
      const existing = state.items.find(
        (i) => i.itemId === action.payload.itemId && i.option === action.payload.option
      );
      if (existing) {
        return {
          items: state.items.map((i) =>
            i.itemId === action.payload.itemId && i.option === action.payload.option
              ? { ...i, quantity: i.quantity + action.payload.quantity }
              : i
          ),
        };
      }
      return { items: [...state.items, action.payload] };
    }

    case "REMOVE_ITEM":
      return {
        items: state.items.filter(
          (i) => !(i.itemId === action.payload.itemId && i.option === action.payload.option)
        ),
      };

    case "UPDATE_QTY": {
      return {
        items: state.items
          .map((i) =>
            i.itemId === action.payload.itemId && i.option === action.payload.option
              ? { ...i, quantity: Math.max(0, i.quantity + action.payload.delta) }
              : i
          )
          .filter((i) => i.quantity > 0),
      };
    }

    case "CLEAR_CART":
      return { items: [] };

    default:
      return state;
  }
};

type CartContextType = {
  items: CartItem[];
  totalItems: number;
  subtotal: number;
  addItem: (item: CartItem) => void;
  removeItem: (itemId: string, option: string) => void;
  updateQty: (itemId: string, option: string, delta: number) => void;
  clearCart: () => void;
};

const CartContext = createContext<CartContextType | null>(null);

const STORAGE_KEY = "massimo_cart";

export const CartProvider = ({ children }: { children: React.ReactNode }) => {
  const [state, dispatch] = useReducer(cartReducer, { items: [] });

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as CartItem[];
        if (Array.isArray(parsed)) {
          dispatch({ type: "INIT", payload: parsed });
        }
      }
    } catch {
      // ignore parse errors
    }
  }, []);

  // Persist to localStorage whenever cart changes
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.items));
    } catch {
      // ignore storage errors
    }
  }, [state.items]);

  const addItem = useCallback((item: CartItem) => {
    dispatch({ type: "ADD_ITEM", payload: item });
  }, []);

  const removeItem = useCallback((itemId: string, option: string) => {
    dispatch({ type: "REMOVE_ITEM", payload: { itemId, option } });
  }, []);

  const updateQty = useCallback((itemId: string, option: string, delta: number) => {
    dispatch({ type: "UPDATE_QTY", payload: { itemId, option, delta } });
  }, []);

  const clearCart = useCallback(() => {
    dispatch({ type: "CLEAR_CART" });
  }, []);

  const totalItems = state.items.reduce((s, i) => s + i.quantity, 0);
  const subtotal = state.items.reduce((s, i) => s + i.price * i.quantity, 0);

  return (
    <CartContext.Provider
      value={{ items: state.items, totalItems, subtotal, addItem, removeItem, updateQty, clearCart }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside <CartProvider>");
  return ctx;
};
