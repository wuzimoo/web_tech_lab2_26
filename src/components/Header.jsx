import { NavLink } from 'react-router-dom';

function Header() {
  return (
    <header className="site-header">
      <h1>Redux Toolkit Events Hub</h1>
      <nav className="main-nav">
        <NavLink to="/" end>
          Головна
        </NavLink>
      </nav>
    </header>
  );
}

export default Header;
