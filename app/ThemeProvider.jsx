"use client";
import { useSelector } from "react-redux";
import { useEffect } from "react";

export default function ThemeProvider() {

  const theme = useSelector((state) => state.darkLight.theme);

  useEffect(() => {
    if (typeof document !== "undefined") {
      // Sync theme to localStorage
      localStorage.setItem("theme", theme.toLowerCase());
      document.documentElement.setAttribute("data-theme", theme);
    }
  }, [theme]);

  return null;
}
