import { Link, useNavigate, useLocation } from "react-router-dom";
import auth from "../lib/auth-helper.js";

function Navbar() {
  const navigate = useNavigate();
  useLocation();
  const jwt = auth.isAuthenticated();

  return (
    <nav className="navbar">
      <div className="logo">
        <img src="/images/logo.png" alt="FS Logo" className="logo-shape" />
        <span className="logo-text">My Portfolio</span>
      </div>

      <ul className="nav-links">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/about">About Me</Link></li>
        <li><Link to="/projects">Projects</Link></li>
        <li><Link to="/education">Education</Link></li>
        <li><Link to="/services">Services</Link></li>
        <li><Link to="/contact">Contact Me</Link></li>

        {!jwt && (
          <>
            <li><Link to="/signup">Sign Up</Link></li>
            <li><Link to="/signin">Sign In</Link></li>
          </>
        )}

        {jwt && (
          <>
            <li className="user-badge">
              {jwt.user.name} ({jwt.user.role})
            </li>
            <li>
              <button
                className="btn btn-small"
                onClick={() => auth.clearJWT(() => navigate("/"))}
              >
                Sign Out
              </button>
            </li>
          </>
        )}
      </ul>
    </nav>
  );
}

export default Navbar;
