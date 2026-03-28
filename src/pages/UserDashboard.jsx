import { useContext, useEffect, useState } from "react";
import { EventContext } from "../context/EventContext";
import { AuthContext } from "../context/AuthContext";
import Calendar from "../components/Calendar";
import EventForm from "./EventForm";
import AlertBox from "../components/AlertBox";

function UserDashboard() {
  const { events } = useContext(EventContext);
  const { logout } = useContext(AuthContext);
  const [message, setMessage] = useState("");

  // Tomorrow Reminder Logic
  useEffect(() => {
    const today = new Date();
    const tomorrow = new Date();
    tomorrow.setDate(today.getDate() + 1);

    events.forEach((event) => {
      const eventDate = new Date(event.date);

      if (
        eventDate.getDate() === tomorrow.getDate() &&
        eventDate.getMonth() === tomorrow.getMonth() &&
        eventDate.getFullYear() === tomorrow.getFullYear()
      ) {
        setMessage(`Reminder: ${event.title} is tomorrow!`);
      }
    });
  }, [events]);   // ✅ FIXED dependency

  return (
    <div className="dashboard-container">
      <button onClick={logout}>Logout</button>
      <h2>User Dashboard</h2>

      <AlertBox message={message} onClose={() => setMessage("")} />

      <EventForm />

      <Calendar events={events} />
    </div>
  );
}

export default UserDashboard;