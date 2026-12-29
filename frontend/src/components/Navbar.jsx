import { NavLink } from 'react-router-dom';

function Navbar() {
  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <NavLink to="/" className="brand">
          <span className="brand-icon" aria-hidden="true">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <circle cx="11" cy="11" r="7" />
              <line x1="16.5" y1="16.5" x2="21" y2="21" />
            </svg>
          </span>
          <span className="brand-text">
            Campus <strong>Lost &amp; Found</strong>
          </span>
        </NavLink>

        <nav className="nav-links" aria-label="Main navigation">
          <NavLink
            to="/"
            end
            className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
          >
            Dashboard
          </NavLink>
          <NavLink
            to="/browse"
            className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
          >
            Browse Items
          </NavLink>
          <NavLink
            to="/report"
            className={({ isActive }) => `nav-link nav-cta${isActive ? ' active' : ''}`}
          >
            + Report Item
          </NavLink>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
