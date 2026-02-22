import { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '../store/hooks.js';
import {
  selectAllEvents,
  selectEventsError,
  selectEventsHasMore,
  selectEventsPage,
  selectEventsStatus,
} from '../selectors/eventsSelectors.js';
import { fetchEventsPage, incrementPage, resetEvents } from '../slices/eventsSlice.js';
import EventList from '../components/EventList.jsx';
import Loader from '../components/Loader.jsx';
import Skeleton from '../components/Skeleton.jsx';
import ErrorState from '../components/ErrorState.jsx';
import { debounce } from '../utils/debounce.js';
import { setDocumentTitle } from '../utils/title.js';

const LIMIT = 10;

function Home() {
  const dispatch = useAppDispatch();
  const events = useAppSelector(selectAllEvents);
  const status = useAppSelector(selectEventsStatus);
  const error = useAppSelector(selectEventsError);
  const hasMore = useAppSelector(selectEventsHasMore);
  const page = useAppSelector(selectEventsPage);

  useEffect(() => {
    setDocumentTitle('Events — Redux Toolkit');
  }, []);

  useEffect(() => {
    dispatch(fetchEventsPage({ page, limit: LIMIT }));
  }, [dispatch, page]);

  useEffect(() => {
    const handleScroll = debounce(() => {
      if (status === 'loading' || !hasMore) {
        return;
      }
      const nearBottom =
        window.innerHeight + window.scrollY >= document.body.offsetHeight - 300;
      if (nearBottom) {
        dispatch(incrementPage());
      }
    }, 250);

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [dispatch, status, hasMore]);

  const handleRetry = () => {
    dispatch(resetEvents());
    dispatch(fetchEventsPage({ page: 1, limit: LIMIT }));
  };

  return (
    <section>
      <div className="page-heading">
        <h2>Каталог професійних івентів</h2>
        <p>JSONPlaceholder використовується як API. Скролюй вниз і отримуй ще подій.</p>
      </div>

      {error ? <ErrorState message={error} onRetry={handleRetry} /> : null}
      {status === 'loading' && events.length === 0 ? (
        <div className="event-list">
          {Array.from({ length: 6 }).map((_, index) => (
            <Skeleton key={index} />
          ))}
        </div>
      ) : (
        <EventList events={events} />
      )}

      {status === 'loading' && events.length > 0 ? (
        <Loader label="Підвантаження нових подій..." />
      ) : null}

      {!hasMore && status === 'succeeded' ? (
        <p className="end-message">Це всі події, які повернув API.</p>
      ) : null}
    </section>
  );
}

export default Home;
