import { Link } from 'react-router-dom';
import { useEffect } from 'react';
import { setDocumentTitle } from '../utils/title.js';

function NotFound() {
  useEffect(() => {
    setDocumentTitle('404 — Сторінку не знайдено');
  }, []);

  return (
    <section className="not-found">
      <h2>404</h2>
      <p>На жаль, ми не знайшли потрібну сторінку. Спробуйте повернутися на головну.</p>
      <Link to="/" className="btn primary">
        Повернутися
      </Link>
    </section>
  );
}

export default NotFound;
