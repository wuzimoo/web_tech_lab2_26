import { Link } from 'react-router-dom';

function EventCard({ id, title, body }) {
  return (
    <article className="event-card">
      <h3>{title}</h3>
      <p>{body}</p>
      <div className="event-card-actions">
        <Link to={`/participants/${id}`} className="btn primary">
          Переглянути учасників
        </Link>
      </div>
    </article>
  );
}

export default EventCard;
