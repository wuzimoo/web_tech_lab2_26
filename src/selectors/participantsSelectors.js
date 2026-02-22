import { createSelector } from '@reduxjs/toolkit';
import { participantsAdapter } from '../slices/participantsSlice.js';

const baseSelectors = participantsAdapter.getSelectors((state) => state.participants);

const selectParticipantsState = (state) => state.participants;
const selectByEventIdMap = (state) => state.participants.byEventId;
const selectCurrentEventId = (state) => state.participants.currentEventId;
export const selectParticipantsQuery = (state) => state.participants.query;
export const selectParticipantsStatus = (state) => state.participants.status;
export const selectParticipantsError = (state) => state.participants.error;

export const selectParticipantsByCurrentEvent = createSelector(
  [baseSelectors.selectEntities, selectByEventIdMap, selectCurrentEventId],
  (entities, byEventMap, currentEventId) => {
    if (!currentEventId || !byEventMap[currentEventId]) {
      return [];
    }
    return byEventMap[currentEventId]
      .map((participantId) => entities[participantId])
      .filter(Boolean);
  }
);

export const selectFilteredParticipants = createSelector(
  [selectParticipantsByCurrentEvent, selectParticipantsQuery],
  (participants, query) => {
    if (!query) {
      return participants;
    }
    const term = query.toLowerCase();
    return participants.filter(
      (participant) =>
        participant.name.toLowerCase().includes(term) ||
        participant.email.toLowerCase().includes(term)
    );
  }
);
