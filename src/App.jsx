import { Routes, Route, Link } from 'react-router-dom';
import Header from './components/Header.jsx';
import Home from './routes/Home.jsx';
import Participants from './routes/Participants.jsx';
import NotFound from './routes/NotFound.jsx';

function App() {
  return (
    <div className="app-shell">
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/participants/:eventId" element={<Participants />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <footer className="footer-note">
        <Link to="/">Повернутися на головну</Link>
      </footer>
    </div>
  );
}

export default App;
