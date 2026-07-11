import React  from "react";
import { timetable } from "./Timetable";


function App() {

  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]); 
  const [attendanceData, setAttendanceData] = useState(() => {
    return JSON.parse(localStorage.getItem("attendanceData")) || {};
  });
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');

  const daysOfWeek = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  const dateObj = new Date(selectedDate);
  const weekday = daysOfWeek[dateObj.getDay()];

  const dailyClasses = timetable[weekday] || [];
  return (
    <div style={{ display: "flex", justifyContent: "center", alignItems: "center", height: "100vh" }}>

      <h1>Attendance Tracker</h1>
    </div>
  );
}

export default App; 