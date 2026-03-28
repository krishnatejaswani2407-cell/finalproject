import { useContext } from "react";
import { useParams } from "react-router-dom";
import { EventContext } from "../context/EventContext";

function RegistrationPage() {
  const { id } = useParams();
  const { events, registerUser } = useContext(EventContext);

  const event = events.find((e) => e.id === parseInt(id));

  if (!event) return <h2>Event Not Found</h2>;

  const availableSeats =
    event.seats - (event.registrations?.length || 0);

  return (
    <div>
      <h2>{event.title}</h2>
      <p>Available Seats: {availableSeats}</p>

      <button
        onClick={() => {
          if (availableSeats > 0) {
            registerUser(event.id, {
              name: "Direct User",
            });
            alert("Registered Successfully!");
          } else {
            alert("Seats Full!");
          }
        }}
      >
        Register
      </button>
    </div>
  );
}

export default RegistrationPage;