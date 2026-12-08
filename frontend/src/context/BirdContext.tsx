
import { createContext, useContext, useEffect, useState } from "react";
import type { ReactNode } from "react";
import { fetchBirds } from "../api/api";
import type { Bird } from "../data/birds";
type BirdContextType = {
  birds: Bird[];
  isLoading: boolean;
  error: string | null;
};

const BirdContext = createContext<BirdContextType | undefined>(undefined);

export function BirdProvider({ children }: { children: ReactNode }) {
  const [birds, setBirds] = useState<Bird[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadBirds() {
      try {
        const data = await fetchBirds();

        const formattedBirds: Bird[] = data.map((bird: any) => ({
          name: bird.name,
          latinName: bird.latin_name,
          description: bird.description,
          image: bird.image,
          category: bird.category,
          slug: bird.slug,
        }));

        setBirds(formattedBirds);
      } catch {
        setError("Nem sikerült betölteni a madarakat.");
      } finally {
        setIsLoading(false);
      }
    }

    loadBirds();
  }, []);

  return (
    <BirdContext.Provider value={{ birds, isLoading, error }}>
      {children}
    </BirdContext.Provider>
  );
}

export function useBirds() {
  const context = useContext(BirdContext);

  if (!context) {
    throw new Error("useBirds must be used within a BirdProvider");
  }

  return context;
}
