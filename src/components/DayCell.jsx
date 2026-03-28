import EventCard from "./EventCard";

function DayCell({ day, events, isToday }) {
  return (
    <div className={`day-cell ${isToday ? "today" : ""}`}>
      <div className="date-number">{day}</div>

      {events.map((event) => (
        <EventCard key={event.id} event={event} />
      ))}
    </div>
  );
}

export default DayCell;