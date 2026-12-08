
import { createContext, useContext } from "react";
import type { ReactNode } from "react";
import { birds } from "../data/birds";
import type { Bird } from "../data/birds";

type BirdContextType = {
  birds: Bird[];
};

const BirdContext = createContext<BirdContextType | undefined>(undefined);

export function BirdProvider({ children }: { children: ReactNode }) {
  return (
    <BirdContext.Provider value={{ birds }}>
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
