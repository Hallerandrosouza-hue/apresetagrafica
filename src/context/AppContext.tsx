import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import { Project, Material, UserProfile } from '../types';

const PRELOADED_MATERIALS: Material[] = [
  { id: "mat_1", name: "Glossy Orange Vinyl", type: "Glossy", colorHex: "#E85C1A", active: true },
  { id: "mat_2", name: "Gloss Carbon Fiber", type: "Carbon", colorHex: "#1C1C1E", active: false },
  { id: "mat_3", name: "Matte Midnight Black", type: "Matte", colorHex: "#0D0D0D", active: false },
  { id: "mat_4", name: "Iridescent Pearl Satin", type: "Satin", colorHex: "#A5B4FC", active: false },
  { id: "mat_5", name: "Brushed Chrome Silver", type: "Metal", colorHex: "#BC7A3E", active: false }
];

interface AppContextType {
  view: "landing" | "dashboard" | "editor";
  setView: (view: "landing" | "dashboard" | "editor") => void;
  user: UserProfile | null;
  authLoading: boolean;
  theme: "dark" | "light";
  toggleTheme: () => void;
  activeProjectId: string | null;
  setActiveProjectId: (id: string | null) => void;
  materials: Material[];
  setMaterials: React.Dispatch<React.SetStateAction<Material[]>>;
  activeMaterial: Material;
  selectMaterial: (id: string) => void;
  loginSimulated: (email: string, name?: string) => void;
  signInWithGoogle: () => Promise<void>;
  logout: () => Promise<void>;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const DEFAULT_USER: UserProfile = {
  uid: "mock-user-123",
  email: "soliveira.tech@gmail.com",
  displayName: "Samuel Oliveira",
  photoURL: null,
  emailVerified: true
};

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [view, setView] = useState<"landing" | "dashboard" | "editor">("landing");
  const [user, setUser] = useState<UserProfile | null>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [activeProjectId, setActiveProjectId] = useState<string | null>(null);
  const [materials, setMaterials] = useState<Material[]>(PRELOADED_MATERIALS);

  useEffect(() => {
    try {
      const savedTheme = localStorage.getItem('guarasix_theme') as "dark" | "light" | null;
      const initialTheme = savedTheme || "dark";
      setTheme(initialTheme);
      try {
        if (initialTheme === "dark") {
          document.documentElement.classList.add('dark');
        } else {
          document.documentElement.classList.remove('dark');
        }
      } catch (_) {}

      const savedMock = localStorage.getItem('guarasix_mock_user');
      if (savedMock) {
        setUser(JSON.parse(savedMock));
      } else {
        setUser(DEFAULT_USER);
        try { localStorage.setItem('guarasix_mock_user', JSON.stringify(DEFAULT_USER)); } catch (_) {}
      }
    } catch (_) {
      setUser(DEFAULT_USER);
    }
    setAuthLoading(false);
  }, []);

  const toggleTheme = () => {
    setTheme(prev => {
      const next = prev === "dark" ? "light" : "dark";
      localStorage.setItem('guarasix_theme', next);
      if (next === "dark") {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
      return next;
    });
  };

  const loginSimulated = (email: string, name?: string) => {
    const mockUser: UserProfile = {
      uid: "mock-user-123",
      email: email,
      displayName: name || "Samuel Oliveira",
      photoURL: null,
      emailVerified: true
    };
    setUser(mockUser);
    localStorage.setItem('guarasix_mock_user', JSON.stringify(mockUser));
  };

  const signInWithGoogle = async () => {
    loginSimulated("soliveira.tech@gmail.com", "Samuel Oliveira");
  };

  const logout = async () => {
    setUser(null);
    localStorage.removeItem('guarasix_mock_user');
    setView("landing");
  };

  const activeMaterial = useMemo(() => {
    return materials.find(m => m.active) || materials[0];
  }, [materials]);

  const selectMaterial = (id: string) => {
    setMaterials(prev => prev.map(m => ({
      ...m,
      active: m.id === id
    })));
  };

  return (
    <AppContext.Provider value={{
      view, setView,
      user, authLoading,
      theme, toggleTheme,
      activeProjectId, setActiveProjectId,
      materials, setMaterials,
      activeMaterial, selectMaterial,
      loginSimulated, signInWithGoogle, logout
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};
