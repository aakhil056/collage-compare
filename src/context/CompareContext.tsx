"use client";

import { createContext, useContext, useState } from "react";

interface CompareContextType {
  compareList: number[];
  addToCompare: (id: number) => void;
  removeFromCompare: (id: number) => void;
  setCompareList: (ids: number[]) => void;
}

const CompareContext = createContext<CompareContextType | undefined>(undefined);

export function CompareProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [compareList, setCompareList] = useState<number[]>([]);

  const addToCompare = (id: number) => {
    if (compareList.includes(id)) return;

    if (compareList.length >= 3) {
      alert("You can compare a maximum of 3 colleges.");
      return;
    }

    setCompareList([...compareList, id]);
  };

  const removeFromCompare = (id: number) => {
    setCompareList(compareList.filter((item) => item !== id));
  };

  return (
    <CompareContext.Provider
      value={{
        compareList,
        addToCompare,
        removeFromCompare,
        setCompareList,
      }}
    >
      {children}
    </CompareContext.Provider>
  );
}

export function useCompare() {
  const context = useContext(CompareContext);

  if (!context) {
    throw new Error("useCompare must be used inside CompareProvider");
  }

  return context;
}
