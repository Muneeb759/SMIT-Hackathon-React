import { Link, useLocation } from "react-router-dom";
import "./../styles.css";

export default function Navbar() {
  const location = useLocation();

  const linkClass = (path) =>
    location.pathname === path
      ? "nav-link active-link"
      : "nav-link";

  return (
    <nav className="navbar">
      <div className="nav-left">
        <div className="nav-logo">StudentMS</div>
      </div>

      <div className="nav-right">
        <Link to="/" className={linkClass("/")}>Home</Link>
        <Link to="/students" className={linkClass("/students")}>Students</Link>
        <Link to="/dashboard" className={linkClass("/dashboard")}>Dashboard</Link>
        <Link to="/about" className={linkClass("/about")}>About</Link>
      </div>
    </nav>
  );
}
