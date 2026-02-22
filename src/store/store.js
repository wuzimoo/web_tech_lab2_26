import { configureStore } from '@reduxjs/toolkit';
import eventsReducer from '../slices/eventsSlice.js';

export const store = configureStore({
  reducer: {
    events: eventsReducer,
  },
});
