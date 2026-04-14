// Import styles and dependencies
import "./App.css";
import { useEffect, useState } from "react";
import { format } from "date-fns";

function App() {
  // State to store current date and time
  const [now, setNow] = useState(new Date());

  // Start a timer that updates the clock every second
  useEffect(() => {
    const timer = setInterval(() => {
      setNow(new Date());
    }, 1000);

    // Cleanup to prevent memory leaks
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="app">
      <div className="clock-card">
        <h1>Color Clock</h1>

        {/* Display the formatted current date and time */}
        <p>{format(now, "EEEE, MMMM d, yyyy h:mm:ss a")}</p>
      </div>
    </div>
  );
}

export default App;