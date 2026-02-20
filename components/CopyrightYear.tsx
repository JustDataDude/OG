"use client";

import { useState, useEffect } from "react";

/** Renders current year only after mount so server and initial client render match (avoids hydration mismatch). */
export default function CopyrightYear() {
  const [year, setYear] = useState<string>("");
  useEffect(() => {
    setYear(String(new Date().getFullYear()));
  }, []);
  return <>{year}</>;
}
