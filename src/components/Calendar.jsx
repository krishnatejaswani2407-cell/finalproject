import { useState } from "react";
import DayCell from "./DayCell";
import "../styles/calendar.css";

function Calendar({ events }) {
  const [currentDate, setCurrentDate] = useState(new Date());

  const month = currentDate.getMonth();
  const year = currentDate.getFullYear();

  const firstDay = new Date(year, month, 1).getDay();
  const totalDays = new Date(year, month + 1, 0).getDate();

  const monthName = currentDate.toLocaleString("default", {
    month: "long",
  });

  const today = new Date();

  const daysArray = [];

  for (let i = 0; i < firstDay; i++) {
    daysArray.push(<div key={"empty" + i} className="empty" />);
  }

  for (let i = 1; i <= totalDays; i++) {
    const dayEvents = events.filter(
      (e) =>
        new Date(e.date).getDate() === i &&
        new Date(e.date).getMonth() === month &&
        new Date(e.date).getFullYear() === year
    );

    const isToday =
      today.getDate() === i &&
      today.getMonth() === month &&
      today.getFullYear() === year;

    daysArray.push(
      <DayCell
        key={i}
        day={i}
        events={dayEvents}
        isToday={isToday}
      />
    );
  }

  return (
    <div className="calendar-container">
      <div className="calendar-header">
        <button onClick={() => setCurrentDate(new Date(year, month - 1))}>
          ←
        </button>

        <button onClick={() => setCurrentDate(new Date())}>
          Today
        </button>

        <button onClick={() => setCurrentDate(new Date(year, month + 1))}>
          →
        </button>

        <h2>{monthName} {year}</h2>
      </div>

      <div className="weekdays">
        {["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].map(d=>(
          <div key={d}>{d}</div>
        ))}
      </div>

      <div className="calendar-grid">{daysArray}</div>
    </div>
  );
}

export default Calendar;