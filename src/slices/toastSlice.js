import { createSlice, nanoid } from '@reduxjs/toolkit';

const initialState = {
  queue: [],
};

const toastSlice = createSlice({
  name: 'toast',
  initialState,
  reducers: {
    pushToast: {
      reducer(state, action) {
        state.queue.push(action.payload);
      },
      prepare({ type = 'info', message }) {
        return {
          payload: {
            id: nanoid(),
            type,
            message,
          },
        };
      },
    },
    removeToast(state, action) {
      state.queue = state.queue.filter((toast) => toast.id !== action.payload);
    },
  },
});

export const { pushToast, removeToast } = toastSlice.actions;
export default toastSlice.reducer;
