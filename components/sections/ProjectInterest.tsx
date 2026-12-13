"use client";

import { createContext, useContext, useState, type ReactNode } from "react";

const Interest = createContext<{
  topic: string;
  select: (topic: string) => void;
} | null>(null);

export function ProjectInterest({ children }: { children: ReactNode }) {
  const [topic, select] = useState("");
  return <Interest.Provider value={{topic, select}}>{children}</Interest.Provider>;
}

export function useProjectInterest() {
  return useContext(Interest);
}
