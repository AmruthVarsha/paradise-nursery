import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  items: {}, // { [productId]: {id, name, price, image, qty} }
  totalQuantity: 0,
  totalAmount: 0,
};

const recalcTotals = (state) => {
  let qty = 0;
  let amount = 0;
  Object.values(state.items).forEach(it => {
    qty += it.qty;
    amount += it.qty * it.price;
  });
  state.totalQuantity = qty;
  state.totalAmount = amount;
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addItem: (state, action) => {
      const product = action.payload; // {id, name, price, image}
      const id = product.id;
      if (!state.items[id]) {
        state.items[id] = { ...product, qty: 1 };
      } else {
        state.items[id].qty += 1;
      }
      recalcTotals(state);
    },
    increaseQty: (state, action) => {
      const id = action.payload;
      if (state.items[id]) {
        state.items[id].qty += 1;
      }
      recalcTotals(state);
    },
    decreaseQty: (state, action) => {
      const id = action.payload;
      if (state.items[id]) {
        state.items[id].qty -= 1;
        if (state.items[id].qty <= 0) {
          delete state.items[id];
        }
      }
      recalcTotals(state);
    },
    deleteItem: (state, action) => {
      const id = action.payload;
      if (state.items[id]) {
        delete state.items[id];
      }
      recalcTotals(state);
    },
    clearCart: (state) => {
      state.items = {};
      state.totalAmount = 0;
      state.totalQuantity = 0;
    },
  },
});

export const { addItem, increaseQty, decreaseQty, deleteItem, clearCart } = cartSlice.actions;
export default cartSlice.reducer;
