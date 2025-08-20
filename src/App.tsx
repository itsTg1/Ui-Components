import { useState } from "react";
import ComponentDemo from "./demo/ComponentDemo";
import { SunMoon } from 'lucide-react';
function App() {
  const [darkMode, setDarkMode] = useState(true);

  return (
    <div className={darkMode ? "dark" : ""}>
      <div className="min-h-screen bg-gray-100 dark:bg-gray-900 dark:text-gray-100 transition-colors duration-500">
        <button
          onClick={() => setDarkMode(!darkMode)}
          className="m-4 px-4 py-2 rounded-lg bg-gray-300 dark:bg-gray-700 dark:hover:bg-gray-600 hover:bg-gray-400 transition"
        >
          <SunMoon></SunMoon>
        </button>

        <ComponentDemo />
      </div>
    </div>
  );
}

export default App;
