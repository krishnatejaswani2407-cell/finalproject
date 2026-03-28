import { createContext, useState, useEffect } from "react";

export const EventContext = createContext();

export const EventProvider = ({ children }) => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // ✅ FETCH EVENTS FROM JSON
  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const res = await fetch("/data/events.json");
        const data = await res.json();

        console.log("Fetched Data:", data); // 🔍 DEBUG

        setEvents(data);
      } catch (err) {
        console.error(err);
        setError("Failed to load events");
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, []);

  // ✅ ADD EVENT
  const addEvent = (event) => {
    const newEvent = {
      ...event,
      id: Date.now(),
      registrations: [],
    };

    setEvents((prev) => [...prev, newEvent]);
  };

  // ✅ DELETE EVENT
  const deleteEvent = (id) => {
    setEvents((prev) => prev.filter((e) => e.id !== id));
  };

  // ✅ REGISTER USER
  const registerUser = (id, userData) => {
    setEvents((prev) =>
      prev.map((e) =>
        e.id === id
          ? {
              ...e,
              registrations: [...(e.registrations || []), userData],
            }
          : e
      )
    );
  };

  return (
    <EventContext.Provider
      value={{
        events,
        addEvent,
        deleteEvent,
        registerUser,
        loading,
        error,
      }}
    >
      {children}
    </EventContext.Provider>
  );
};