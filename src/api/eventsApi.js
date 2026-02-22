import { httpJSON } from './http.js';

export function getEventsPage(page, limit) {
  return httpJSON(`/posts?_page=${page}&_limit=${limit}`);
}

export function getEventById(eventId) {
  return httpJSON(`/posts/${eventId}`);
}
