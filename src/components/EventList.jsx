import EventCard from './EventCard.jsx';

function EventList({ events }) {
  if (!events.length) {
    return <p className="empty-state">Події завантажуються...</p>;
  }

  return (
    <div className="event-list">
      {events.map((event) => (
        <EventCard key={event.id} id={event.id} title={event.title} body={event.body} />
      ))}
    </div>
  );
}

export default EventList;
