import { useContext } from "react";
import { EventContext } from "../context/EventContext";
import { AuthContext } from "../context/AuthContext";
import Calendar from "../components/Calendar";
import EventForm from "./EventForm";
import "../styles/dashboard.css";

function AdminDashboard() {
  const { events, deleteEvent } = useContext(EventContext);
  const { logout } = useContext(AuthContext);

  return (
    <div className="dashboard-container">
      <button onClick={logout}>Logout</button>
      <h2>Admin Dashboard</h2>

      <EventForm />

      <Calendar events={events} />

      {events.map((e) => (
        <div key={e.id}>
          {e.title}
          <button onClick={() => deleteEvent(e.id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}

export default AdminDashboard;