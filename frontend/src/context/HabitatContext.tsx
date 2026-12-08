import { createContext, useContext, useEffect, useState } from "react";
import type { ReactNode } from "react";
import { fetchHabitats } from "../api/api";
import type { Habitat } from "../data/habitats";

type HabitatContextType = {
  habitats: Habitat[];
  isLoading: boolean;
  error: string | null;
};

const HabitatContext = createContext<HabitatContextType | undefined>(undefined);

export function HabitatProvider({ children }: { children: ReactNode }) {
  const [habitats, setHabitats] = useState<Habitat[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadHabitats() {
      try {
        const data = await fetchHabitats();
        setHabitats(data);
      } catch {
        setError("Nem sikerült betölteni az élőhelyeket.");
      } finally {
        setIsLoading(false);
      }
    }
    loadHabitats();
  }, []);

  return (
    <HabitatContext.Provider value={{ habitats, isLoading, error }}>
      {children}
    </HabitatContext.Provider>
  );
}

export function useHabitats() {
  const context = useContext(HabitatContext);

  if (!context) {
    throw new Error("useHabitats must be use within a HabitatProvider");
  }
  return context;
}
