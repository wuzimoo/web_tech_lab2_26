import { createAsyncThunk, createEntityAdapter, createSlice } from '@reduxjs/toolkit';
import { getParticipantsByEvent } from '../api/participantsApi.js';
import { pushToast } from './toastSlice.js';

export const participantsAdapter = createEntityAdapter();

const initialState = participantsAdapter.getInitialState({
  status: 'idle',
  error: null,
  currentEventId: null,
  query: '',
  byEventId: {},
});

export const fetchParticipantsByEvent = createAsyncThunk(
  'participants/fetchByEvent',
  async (eventId, { rejectWithValue, dispatch }) => {
    try {
      const data = await getParticipantsByEvent(eventId);
      dispatch(
        pushToast({ type: 'success', message: 'Список учасників успішно оновлено' })
      );
      return { eventId, data };
    } catch (error) {
      dispatch(
        pushToast({
          type: 'error',
          message: error.message || 'Не вдалося завантажити учасників',
        })
      );
      return rejectWithValue(error.message || 'Не вдалося завантажити учасників');
    }
  }
);

const participantsSlice = createSlice({
  name: 'participants',
  initialState,
  reducers: {
    setParticipantsQuery(state, action) {
      state.query = action.payload;
    },
    setCurrentEventId(state, action) {
      state.currentEventId = action.payload;
    },
    clearParticipants(state) {
      participantsAdapter.removeAll(state);
      state.byEventId = {};
      state.currentEventId = null;
      state.query = '';
      state.status = 'idle';
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchParticipantsByEvent.pending, (state, action) => {
        state.status = 'loading';
        state.error = null;
        state.currentEventId = action.meta.arg;
      })
      .addCase(fetchParticipantsByEvent.fulfilled, (state, action) => {
        const { eventId, data } = action.payload;
        participantsAdapter.upsertMany(state, data);
        state.byEventId[eventId] = data.map((participant) => participant.id);
        state.status = 'succeeded';
        state.error = null;
        state.currentEventId = eventId;
      })
      .addCase(fetchParticipantsByEvent.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload || action.error.message || 'Сталася помилка';
      });
  },
});

export const { setParticipantsQuery, setCurrentEventId, clearParticipants } =
  participantsSlice.actions;
export default participantsSlice.reducer;
