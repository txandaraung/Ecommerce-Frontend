// contexts/CartContexts.tsx

import React, { createContext, useReducer, useEffect, useContext } from "react";
import { showToastSuccess } from "../Utils/alert";

// Types
interface CartItem {
    id: number;
    title: string;
    // description: string;
    price: number;
    imageUrl: string;
    // contactInfo:string;
    // postedAt: string;
    // sellerUsername: string;
    // thumbnail: string;
    // category: string;
    // vendorId: string;
    quantity: number;
}

interface CartState {
  items: CartItem[];
}

type Action =
  | { type: "ADD_TO_CART"; payload: CartItem }
  | { type: "REMOVE_FROM_CART"; payload: number }
  | { type: "UPDATE_QUANTITY"; payload: { id: number; quantity: number } }
  | { type: "INIT_CART"; payload: CartItem[] };


const initialState: CartState = {
  items: [],
};

function cartReducer(state: CartState, action: Action): CartState {
  switch (action.type) {
    case "ADD_TO_CART": {
      showToastSuccess("Product added Successfully")
      const existing = state.items.find((item) => item.id === action.payload.id);
      if (existing) {
        return {
          ...state,
          items: state.items.map((item) =>
            item.id === action.payload.id
              ? { ...item, quantity: item.quantity + action.payload.quantity }
              : item
          ),
        };
      }
      return { ...state, items: [...state.items, action.payload] };
    }

    case "REMOVE_FROM_CART":
      {
        showToastSuccess("Product Removed Succussfully")
         return {
        ...state,
        items: state.items.filter((item) => item.id !== action.payload),
      };
      }
     

    case "UPDATE_QUANTITY":
      return {
        ...state,
        items: state.items.map((item) =>
          item.id === action.payload.id
            ? { ...item, quantity: Math.max(action.payload.quantity, 1) }
            : item
        ),
      };

    case "INIT_CART":
      return {
        ...state,
        items: action.payload,
      };

    default:
      return state;
  }
}


const CartContext = createContext<{
  state: CartState;
  dispatch: React.Dispatch<Action>;
}>({ state: initialState, dispatch: () => {} });

export const CartProvider = ({ children }: { children: React.ReactNode }) => {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  // 🚀 Load cart from localStorage on start
  useEffect(() => {
    const stored = localStorage.getItem("cart");
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        dispatch({ type: "INIT_CART", payload: parsed });
      } catch {
        console.error("Failed to parse cart");
      }
    }
  }, []);

  // 🧠 Save cart to localStorage on change
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(state.items));
  }, [state.items]);

  return (
    <CartContext.Provider value={{ state, dispatch }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
