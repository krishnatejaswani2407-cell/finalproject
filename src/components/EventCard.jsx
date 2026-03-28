import { useContext } from "react";
import { EventContext } from "../context/EventContext";
import { AuthContext } from "../context/AuthContext";
import RegistrationModal from "./RegistrationModal";

function EventCard({ event }) {
  const { deleteEvent } = useContext(EventContext);
  const { user } = useContext(AuthContext);

  const registrations = event.registrations || [];

  const availableSeats =
    event.type === "event" && event.seats
      ? event.seats - registrations.length
      : null;

  // ✅ CHECK IF EVENT IS COMPLETED
  const today = new Date();
  const eventDate = new Date(event.date);

  // Remove time part for accurate comparison
  today.setHours(0, 0, 0, 0);
  eventDate.setHours(0, 0, 0, 0);

  const isPastEvent = eventDate < today;

  return (
    <div className={`event-card ${event.type}`}>
      <strong>{event.title}</strong>

      {/* ✅ Show seat info */}
      {event.type === "event" && (
        <p>
          {registrations.length}/{event.seats} seats filled
        </p>
      )}

      {/* 🚫 COMPLETED EVENT MESSAGE */}
      {isPastEvent && (
        <p style={{ color: "gray", fontWeight: "bold" }}>
          Event Completed – You cannot register
        </p>
      )}

      {/* ✅ REGISTER BUTTON (ONLY IF NOT PAST) */}
      {event.type === "event" &&
        user?.role === "user" &&
        availableSeats > 0 &&
        !isPastEvent && (
          <RegistrationModal event={event} />
        )}

      {/* ❌ Seats Full */}
      {event.type === "event" &&
        availableSeats !== null &&
        availableSeats <= 0 &&
        !isPastEvent && (
          <p style={{ color: "red" }}>Seats Full</p>
        )}

      {/* 🧑‍💼 ADMIN DELETE */}
      {user?.role === "admin" && (
        <button onClick={() => deleteEvent(event.id)}>
          Delete
        </button>
      )}
    </div>
  );
}

export default EventCard;