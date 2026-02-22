import { eventsAdapter } from '../slices/eventsSlice.js';

const selectors = eventsAdapter.getSelectors((state) => state.events);

export const selectAllEvents = selectors.selectAll;
export const selectEventById = selectors.selectById;
export const selectEventsStatus = (state) => state.events.status;
export const selectEventsError = (state) => state.events.error;
export const selectEventsHasMore = (state) => state.events.hasMore;
export const selectEventsPage = (state) => state.events.page;
