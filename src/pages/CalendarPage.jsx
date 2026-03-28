import { useContext } from "react";
import { EventContext } from "../context/EventContext";
import Calendar from "../components/Calendar";
import Navbar from "../components/Navbar";

function CalendarPage() {
  const { events, loading, error } = useContext(EventContext);

  if (loading) return <h3>Loading events...</h3>;
  if (error) return <h3>{error}</h3>;
  if (events.length === 0) return <h3>No events available</h3>;

  return (
    <div className="dashboard">
      <Navbar />
      <h2 style={{ textAlign: "center" }}>Full Calendar View</h2>
      <Calendar events={events} />
    </div>
  );
}

export default CalendarPage;