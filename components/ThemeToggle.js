"use client";
import { useEffect, useState } from "react";

// Light / dark switch for the landing pages and the dashboard (saved in localStorage)
export default function ThemeToggle() {
  const [dark, setDark] = useState(false);
  useEffect(() => {
    const d = localStorage.getItem("theme") === "mentor-dark";
    setDark(d);
    document.documentElement.dataset.theme = d ? "mentor-dark" : "mentor";
  }, []);
  const toggle = () => {
    const next = !dark;
    const t = next ? "mentor-dark" : "mentor";
    setDark(next);
    document.documentElement.dataset.theme = t;
    localStorage.setItem("theme", t);
  };
  return <button onClick={toggle} className="btn btn-ghost btn-circle btn-sm" aria-label="Toggle theme">{dark ? "☀️" : "🌙"}</button>;
}
