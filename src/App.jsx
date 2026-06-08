import React, { useState, useEffect } from 'react';
import Dashboard from './pages/Dashboard';

/**
 * App component that wraps the dashboard and manages global states
 * such as light/dark mode triggers.
 */
function App() {
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('theme-preference');
    if (saved !== null) {
      return saved === 'dark';
    }
    return true; // Default to night mode (dark)
  });

  // Sync state with HTML document classes for potential tailwind dark styling
  useEffect(() => {
    const root = window.document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
      // Set background color globally to prevent flashing white
      document.body.style.backgroundColor = '#030307';
      localStorage.setItem('theme-preference', 'dark');
    } else {
      root.classList.remove('dark');
      document.body.style.backgroundColor = '#f8fafc';
      localStorage.setItem('theme-preference', 'light');
    }
  }, [darkMode]);

  return (
    <div className={darkMode ? 'dark bg-cyber-dark text-slate-100' : 'bg-slate-50 text-slate-800'}>
      <Dashboard darkMode={darkMode} setDarkMode={setDarkMode} />
    </div>
  );
}

export default App;
