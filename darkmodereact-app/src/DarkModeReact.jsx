

import { useState, useEffect } from "react";


// useLocalStorage hook
function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    const stored = localStorage.getItem(key);
    return stored ? JSON.parse(stored) : initialValue;
  });

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);

  return [value, setValue];
}

// useWindowSize hook
function useWindowSize() {
  const [size, setSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  });

  useEffect(() => {
    const handleResize = () => {
      setSize({ width: window.innerWidth, height: window.innerHeight });
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return size;
}

export default function App() {
  const { width } = useWindowSize();
  const isDesktop = width >= 1024;

  const [theme, setTheme] = useLocalStorage("theme", "light");

  // mobile-ზე ყოველთვის light
  const activeTheme = isDesktop ? theme : "light";

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  useEffect(() => {
    document.body.className = activeTheme;
  }, [activeTheme]);

  return (
    <div className={`app ${activeTheme}`}>
      <h1>Dark / Light Mode App</h1>
      <p>Current theme: {activeTheme}</p>

      {isDesktop && (
        <button onClick={toggleTheme}>Toggle Theme</button>
      )}

      {!isDesktop && <p>Mobile version always uses Light theme</p>}
    </div>
  );
}
