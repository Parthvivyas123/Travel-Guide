// src/components/Navbar.jsx
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Navbar() {
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout(); // context se user data clear
    navigate("/login"); // login page par redirect
  };

  return (
    <header className="nav">
      <div className="nav__inner">

        {/* Logo */}
        <Link to="/" className="nav__brand">
          <div className="nav__logo">
            <span className="nav__logo-inner" />
          </div>
          <span className="nav__brand-text">NSHPackers</span>
        </Link>

        {/* Links */}
        <nav className="nav__links">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              isActive ? "nav__link nav__link--active" : "nav__link"
            }
          >
            Home
          </NavLink>

          <NavLink
            to="/destinations"
            className={({ isActive }) =>
              isActive ? "nav__link nav__link--active" : "nav__link"
            }
          >
            Destinations
          </NavLink>

          {/* Protected Route */}
          {isAuthenticated && (
            <NavLink
              to="/my-trips"
              className={({ isActive }) =>
                isActive ? "nav__link nav__link--active" : "nav__link"
              }
            >
              My Trips
            </NavLink>
          )}

          <NavLink
            to="/contact"
            className={({ isActive }) =>
              isActive ? "nav__link nav__link--active" : "nav__link"
            }
          >
            Contact Us
          </NavLink>
        </nav>

        {/* Right side */}
        <div className="nav__right">
          <button className="nav__icon-btn" aria-label="Notifications">
            🔔
          </button>

          {/* If user is logged in, show avatar */}
          {isAuthenticated ? (
            <>
              <div className="nav__avatar">
                <span>{user?.name?.[0]?.toUpperCase() || "U"}</span>
              </div>

              <button className="nav__signout" onClick={handleLogout}>
                Sign Out
              </button>
            </>
          ) : (
            <>
              {/* If logged out: show Login + Signup */}
              <Link className="nav__link" to="/login">
                Login
              </Link>
              <Link className="nav__link" to="/signup">
                Signup
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}

export default Navbar;
