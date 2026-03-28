import { useState, useContext } from "react";
import { EventContext } from "../context/EventContext";

function RegistrationModal({ event }) {
  const [show, setShow] = useState(false);
  const { registerUser } = useContext(EventContext);

  const fixedAmount = 1000; // ✅ Fixed Registration Fee

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    if (event.registrations.some((r) => r.email === form.email)) {
      alert("You already registered!");
      return;
    }

    if (event.registrations.length >= event.seats) {
      alert("Seats Full!");
      return;
    }

    // Add fixed amount automatically
    registerUser(event.id, {
      ...form,
      amount: fixedAmount,
    });

    setShow(false);
    alert("Registered Successfully! Fee Paid: ₹1000");
  };

  return (
    <>
      <button onClick={() => setShow(true)}>Register</button>

      {show && (
        <div className="modal" role="dialog" aria-modal="true">
          <div className="modal-content">
            <h3>Register for {event.title}</h3>

            <form onSubmit={handleSubmit}>
              <label>Name</label>
              <input
                required
                onChange={(e) =>
                  setForm({ ...form, name: e.target.value })
                }
              />

              <label>Email</label>
              <input
                type="email"
                required
                onChange={(e) =>
                  setForm({ ...form, email: e.target.value })
                }
              />

              <label>Phone</label>
              <input
                required
                onChange={(e) =>
                  setForm({ ...form, phone: e.target.value })
                }
              />

              {/* ✅ Fixed Fee Display */}
              <p><strong>Registration Fee: ₹1000</strong></p>

              <button type="submit">Submit</button>
              <button
                type="button"
                onClick={() => setShow(false)}
              >
                Cancel
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}

export default RegistrationModal;