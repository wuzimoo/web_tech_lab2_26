import { httpJSON } from './http.js';

export function getParticipantsByEvent(eventId) {
  return httpJSON(`/comments?postId=${eventId}`);
}
