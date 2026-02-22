import { NavLink } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../store/hooks.js';
import { toggleTheme } from '../slices/themeSlice.js';

function Header() {
  const dispatch = useAppDispatch();
  const theme = useAppSelector((state) => state.theme.theme);

  const handleToggleTheme = () => {
    dispatch(toggleTheme());
  };

  return (
    <header className="site-header">
      <div>
        <p className="eyebrow">Лабораторна №2</p>
        <h1>Redux Toolkit Events Hub</h1>
        <p className="subheading">
          Нескінченний список подій, кешовані учасники та глобальне управління станом.
        </p>
      </div>
      <nav className="main-nav">
        <NavLink to="/" className={({ isActive }) => (isActive ? 'active' : '')}>
          Події
        </NavLink>
        <button type="button" className="btn ghost" onClick={handleToggleTheme}>
          Тема: {theme === 'light' ? 'Світла' : 'Темна'}
        </button>
      </nav>
    </header>
  );
}

export default Header;
