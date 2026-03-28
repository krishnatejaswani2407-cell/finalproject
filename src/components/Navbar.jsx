
import { useContext } from "react";
import "../styles/dashboard.css";
import { AuthContext } from "../context/AuthContext";
import { Link } from "react-router-dom";

function Navbar() {
  const { user, logout } = useContext(AuthContext);

  return (
    <div className="navbar">
      <h2>Event Calendar</h2>

      <div>
        {user?.role === "admin" && <Link to="/admin">Admin</Link>}
        {user?.role === "user" && <Link to="/user">User</Link>}
        <Link to="/calendar">Calendar</Link>

        {user && <button onClick={logout}>Logout</button>}
      </div>
    </div>
  );
}

export default Navbar;