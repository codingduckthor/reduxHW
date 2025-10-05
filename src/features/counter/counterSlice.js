import { createSlice } from "@reduxjs/toolkit";

const counterSlice = createSlice({
  name: "counter",
  initialState: { value: 0 },
  reducers: {
    increment: (state) => {
      state.value += 1;
    },
    decrement: (state) => {
      state.value -= 1;
    },
    incrementByAmount: (state, action) => {
      {
        state.value += action.payload;
      }
    },
    resetToZero: (state) => {
      {
        state.value *= 0;
      }
    },
    userInput: (state, action) => {
      state.value = Number(action.payload);
    },
  },
});

export const {
  increment,
  decrement,
  incrementByAmount,
  resetToZero,
  userInput,
} = counterSlice.actions;
export default counterSlice.reducer;
