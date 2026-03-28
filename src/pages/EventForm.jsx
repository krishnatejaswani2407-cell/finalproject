import { useState, useContext } from "react";
import { EventContext } from "../context/EventContext";
import { AuthContext } from "../context/AuthContext";

function EventForm() {
  const { addEvent } = useContext(EventContext);
  const { user } = useContext(AuthContext);

  const [event, setEvent] = useState({
    title: "",
    date: "",
    type: user.role === "user" ? "personal" : "event",
    seats: 0,
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    addEvent({
      ...event,
      createdBy: user.email,
      seats: event.type === "event" ? parseInt(event.seats) : 0,
    });

    alert("Event Added!");
  };

  return (
    <form className="event-form" onSubmit={handleSubmit}>
      <input
        placeholder="Title"
        required
        onChange={(e) => setEvent({ ...event, title: e.target.value })}
      />

      <input
        type="date"
        required
        onChange={(e) => setEvent({ ...event, date: e.target.value })}
      />

      {user.role === "admin" && (
        <select
          onChange={(e) => setEvent({ ...event, type: e.target.value })}
        >
          <option value="event">Event</option>
          <option value="meeting">Meeting</option>
          <option value="festival">Festival</option>
        </select>
      )}

      {user.role === "admin" && event.type === "event" && (
        <input
          type="number"
          placeholder="Seats"
          required
          onChange={(e) => setEvent({ ...event, seats: e.target.value })}
        />
      )}

      <button>Add</button>
    </form>
  );
}

export default EventForm;