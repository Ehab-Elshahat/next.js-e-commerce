/** @format */

"use client";
import React, { useEffect, useState } from "react";
import { useTheme } from "next-themes";

function ThemeToggle() {
  const { theme, systemTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);
  if (!mounted) return null;

  const currentTheme = theme === "system" ? systemTheme : theme;

  return (
    <button
      onClick={() => setTheme(currentTheme === "light" ? "dark" : "light")}
      className="rounded-xl cursor-pointer dark:border-gray-600 bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-200 transition-all p-2"
    >
      {currentTheme === "light" ? "🌙" : "☀️"}
    </button>
  );
}

export default ThemeToggle;
