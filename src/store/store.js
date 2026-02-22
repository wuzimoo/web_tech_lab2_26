import { configureStore } from '@reduxjs/toolkit';
import eventsReducer from '../slices/eventsSlice.js';
import participantsReducer from '../slices/participantsSlice.js';
import themeReducer from '../slices/themeSlice.js';
import toastReducer from '../slices/toastSlice.js';

export const store = configureStore({
  reducer: {
    events: eventsReducer,
    participants: participantsReducer,
    theme: themeReducer,
    toast: toastReducer,
  },
});
