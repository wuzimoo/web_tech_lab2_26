import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../store/hooks.js';
import {
  selectFilteredParticipants,
  selectParticipantsError,
  selectParticipantsQuery,
  selectParticipantsStatus,
} from '../selectors/participantsSelectors.js';
import { selectEventById } from '../selectors/eventsSelectors.js';
import {
  fetchParticipantsByEvent,
  setCurrentEventId,
  setParticipantsQuery,
} from '../slices/participantsSlice.js';
import { getEventById } from '../api/eventsApi.js';
import Loader from '../components/Loader.jsx';
import Skeleton from '../components/Skeleton.jsx';
import ErrorState from '../components/ErrorState.jsx';
import { setDocumentTitle } from '../utils/title.js';

function Participants() {
  const { eventId } = useParams();
  const numericEventId = Number(eventId);
  const isValidId = Number.isInteger(numericEventId) && numericEventId > 0;
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const participants = useAppSelector(selectFilteredParticipants);
  const status = useAppSelector(selectParticipantsStatus);
  const error = useAppSelector(selectParticipantsError);
  const query = useAppSelector(selectParticipantsQuery);
  const cachedIds = useAppSelector((state) => state.participants.byEventId[numericEventId]);
  const eventFromStore = useAppSelector((state) => selectEventById(state, numericEventId));

  const [eventTitle, setEventTitle] = useState(eventFromStore?.title || 'Подія');

  useEffect(() => {
    setDocumentTitle(`Participants: ${eventTitle}`);
  }, [eventTitle]);

  useEffect(() => {
    let ignore = false;
    async function ensureEventTitle() {
      if (!isValidId) {
        setEventTitle('Подія не знайдена');
        return;
      }
      if (eventFromStore) {
        setEventTitle(eventFromStore.title);
        return;
      }
      try {
        const result = await getEventById(numericEventId);
        if (!ignore) {
          setEventTitle(result.title);
        }
      } catch (err) {
        if (!ignore) {
          setEventTitle(`Подія #${numericEventId}`);
        }
      }
    }
    ensureEventTitle();
    return () => {
      ignore = true;
    };
  }, [eventFromStore, numericEventId, isValidId]);

  useEffect(() => {
    dispatch(setParticipantsQuery(''));
  }, [dispatch, numericEventId]);

  useEffect(() => {
    if (!isValidId) {
      return;
    }
    dispatch(setCurrentEventId(numericEventId));
    if (!cachedIds) {
      dispatch(fetchParticipantsByEvent(numericEventId));
    }
  }, [dispatch, numericEventId, cachedIds, isValidId]);

  const handleRetry = () => {
    if (isValidId) {
      dispatch(fetchParticipantsByEvent(numericEventId));
    }
  };

  const handleSearchChange = (event) => {
    dispatch(setParticipantsQuery(event.target.value));
  };

  const showSkeletons = status === 'loading' && !cachedIds;

  if (!isValidId) {
    return (
      <section>
        <div className="page-heading">
          <h2>Учасники</h2>
          <p>Некоректний ідентифікатор події.</p>
        </div>
        <ErrorState message="Цю подію не знайдено" onRetry={() => navigate('/')} />
      </section>
    );
  }

  return (
    <section>
      <div className="page-heading">
        <h2>Учасники події</h2>
        <p>{eventTitle}</p>
      </div>

      <div className="form-actions">
        <button type="button" className="btn ghost" onClick={() => navigate(-1)}>
          Назад
        </button>
        <Link to="/" className="btn ghost">
          На головну
        </Link>
      </div>

      <label className="search-field">
        <span>Пошук за ім'ям або email</span>
        <input
          type="search"
          placeholder="Наприклад, Leanne або @gmail"
          value={query}
          onChange={handleSearchChange}
        />
      </label>

      {error ? <ErrorState message={error} onRetry={handleRetry} /> : null}

      {showSkeletons ? (
        <div className="participants-list">
          {Array.from({ length: 4 }).map((_, index) => (
            <Skeleton key={index} type="list-item" />
          ))}
        </div>
      ) : null}

      {(status === 'succeeded' || cachedIds) && !showSkeletons ? (
        participants.length ? (
          <ul className="participants-list">
            {participants.map((participant) => (
              <li key={participant.id}>
                <div>
                  <p className="participant-name">{participant.name}</p>
                  <p className="participant-email">{participant.email}</p>
                </div>
                <p className="participant-note">{participant.body}</p>
              </li>
            ))}
          </ul>
        ) : (
          <p className="empty-state">За цим запитом учасників не знайдено.</p>
        )
      ) : null}

      {status === 'loading' && cachedIds ? (
        <Loader label="Оновлення інформації про учасників..." />
      ) : null}
    </section>
  );
}

export default Participants;
