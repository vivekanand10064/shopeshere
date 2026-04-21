import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
  name: "cart",
  initialState: [],
  reducers: {

    // ➕ ADD
    addToCart: (state, action) => {
      const item = state.find(p => p.id === action.payload.id);

      if (item) {
        item.quantity += 1;
      } else {
        state.push({ ...action.payload, quantity: 1 });
      }
    },

    // ➖ REMOVE ONE
    decreaseQuantity: (state, action) => {
      const item = state.find(p => p.id === action.payload);

      if (item.quantity > 1) {
        item.quantity -= 1;
      }
    },

    // ❌ REMOVE ITEM
    removeFromCart: (state, action) => {
      return state.filter(p => p.id !== action.payload);
    },

    // 🧹 CLEAR CART
    clearCart: () => []
  }
});

export const { addToCart, decreaseQuantity, removeFromCart, clearCart } = cartSlice.actions;
export default cartSlice.reducer;