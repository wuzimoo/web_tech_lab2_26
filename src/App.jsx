import { useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from './components/Header.jsx';
import ToastHost from './components/ToastHost.jsx';
import Home from './routes/Home.jsx';
import Participants from './routes/Participants.jsx';
import NotFound from './routes/NotFound.jsx';
import { useAppSelector } from './store/hooks.js';

function App() {
  const theme = useAppSelector((state) => state.theme.theme);

  useEffect(() => {
    document.body.dataset.theme = theme;
  }, [theme]);

  return (
    <div className="app-shell">
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/participants/:eventId" element={<Participants />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <ToastHost />
    </div>
  );
}

export default App;
