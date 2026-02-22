import { createAsyncThunk, createEntityAdapter, createSlice } from '@reduxjs/toolkit';
import { getEventsPage } from '../api/eventsApi.js';
import { pushToast } from './toastSlice.js';

export const eventsAdapter = createEntityAdapter();

const initialState = eventsAdapter.getInitialState({
  status: 'idle',
  error: null,
  page: 1,
  hasMore: true,
});

export const fetchEventsPage = createAsyncThunk(
  'events/fetchEventsPage',
  async ({ page, limit }, { rejectWithValue, dispatch }) => {
    try {
      const data = await getEventsPage(page, limit);
      return data;
    } catch (error) {
      dispatch(
        pushToast({
          type: 'error',
          message: error.message || 'Не вдалося завантажити події',
        })
      );
      return rejectWithValue(error.message || 'Не вдалося завантажити події');
    }
  }
);

const eventsSlice = createSlice({
  name: 'events',
  initialState,
  reducers: {
    resetEvents(state) {
      eventsAdapter.removeAll(state);
      state.status = 'idle';
      state.error = null;
      state.page = 1;
      state.hasMore = true;
    },
    incrementPage(state) {
      state.page += 1;
    },
    setHasMore(state, action) {
      state.hasMore = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchEventsPage.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchEventsPage.fulfilled, (state, action) => {
        const { page, limit } = action.meta.arg;
        if (page === 1) {
          eventsAdapter.setAll(state, action.payload);
        } else {
          eventsAdapter.upsertMany(state, action.payload);
        }
        state.status = 'succeeded';
        state.error = null;
        state.hasMore = action.payload.length === limit;
      })
      .addCase(fetchEventsPage.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload || action.error.message || 'Сталася помилка';
      });
  },
});

export const { resetEvents, incrementPage, setHasMore } = eventsSlice.actions;
export default eventsSlice.reducer;
