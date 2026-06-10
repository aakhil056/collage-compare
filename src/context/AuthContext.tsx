"use client";

import { createContext, useContext, useState, useEffect } from "react";

interface User {
  name: string;
  email: string;
}

interface AuthContextType {
  user: User | null;
  savedColleges: number[];
  savedComparisons: number[][];
  login: (email: string, name?: string) => void;
  signup: (name: string, email: string) => void;
  logout: () => void;
  toggleSaveCollege: (id: number) => void;
  isCollegeSaved: (id: number) => boolean;
  saveComparison: (ids: number[]) => void;
  removeComparison: (ids: number[]) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [savedColleges, setSavedColleges] = useState<number[]>([]);
  const [savedComparisons, setSavedComparisons] = useState<number[][]>([]);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    // Load auth state
    const storedUser = localStorage.getItem("cc_user");
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch (e) {
        console.error("Failed to parse stored user", e);
      }
    }

    // Load bookmarks
    const storedColleges = localStorage.getItem("cc_saved_colleges");
    if (storedColleges) {
      try {
        setSavedColleges(JSON.parse(storedColleges));
      } catch (e) {}
    }

    const storedComparisons = localStorage.getItem("cc_saved_comparisons");
    if (storedComparisons) {
      try {
        setSavedComparisons(JSON.parse(storedComparisons));
      } catch (e) {}
    }
  }, []);

  const login = (email: string, name = "Mock User") => {
    const newUser = { name, email };
    setUser(newUser);
    localStorage.setItem("cc_user", JSON.stringify(newUser));

    // Load user-specific bookmarks if they exist
    const userColleges = localStorage.getItem(`cc_saved_colleges_${email}`);
    if (userColleges) {
      setSavedColleges(JSON.parse(userColleges));
    } else {
      setSavedColleges([]);
    }

    const userComparisons = localStorage.getItem(`cc_saved_comparisons_${email}`);
    if (userComparisons) {
      setSavedComparisons(JSON.parse(userComparisons));
    } else {
      setSavedComparisons([]);
    }
  };

  const signup = (name: string, email: string) => {
    login(email, name);
  };

  const logout = () => {
    if (user) {
      // Save current bookmarks to user-specific slots before clearing
      localStorage.setItem(`cc_saved_colleges_${user.email}`, JSON.stringify(savedColleges));
      localStorage.setItem(`cc_saved_comparisons_${user.email}`, JSON.stringify(savedComparisons));
    }
    setUser(null);
    setSavedColleges([]);
    setSavedComparisons([]);
    localStorage.removeItem("cc_user");
    localStorage.removeItem("cc_saved_colleges");
    localStorage.removeItem("cc_saved_comparisons");
  };

  const toggleSaveCollege = (id: number) => {
    if (!user) {
      alert("Please sign in to save colleges.");
      return;
    }
    let updated: number[];
    if (savedColleges.includes(id)) {
      updated = savedColleges.filter((x) => x !== id);
    } else {
      updated = [...savedColleges, id];
    }
    setSavedColleges(updated);
    localStorage.setItem("cc_saved_colleges", JSON.stringify(updated));
    localStorage.setItem(`cc_saved_colleges_${user.email}`, JSON.stringify(updated));
  };

  const isCollegeSaved = (id: number) => {
    return savedColleges.includes(id);
  };

  const saveComparison = (ids: number[]) => {
    if (!user) {
      alert("Please sign in to save comparisons.");
      return;
    }
    // Check duplicates (same elements)
    const exists = savedComparisons.some(
      (comp) =>
        comp.length === ids.length && comp.every((val, i) => val === ids[i])
    );
    if (exists) {
      alert("Comparison already saved!");
      return;
    }

    const updated = [...savedComparisons, ids];
    setSavedComparisons(updated);
    localStorage.setItem("cc_saved_comparisons", JSON.stringify(updated));
    localStorage.setItem(`cc_saved_comparisons_${user.email}`, JSON.stringify(updated));
    alert("Comparison saved successfully!");
  };

  const removeComparison = (ids: number[]) => {
    if (!user) return;
    const updated = savedComparisons.filter(
      (comp) =>
        !(comp.length === ids.length && comp.every((val, i) => val === ids[i]))
    );
    setSavedComparisons(updated);
    localStorage.setItem("cc_saved_comparisons", JSON.stringify(updated));
    localStorage.setItem(`cc_saved_comparisons_${user.email}`, JSON.stringify(updated));
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        savedColleges,
        savedComparisons,
        login,
        signup,
        logout,
        toggleSaveCollege,
        isCollegeSaved,
        saveComparison,
        removeComparison,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
