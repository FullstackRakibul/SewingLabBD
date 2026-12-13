import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

export type ThemeMode = "light" | "dark";

export interface AccentPreset {
  id: string;
  label: string;
  hex: string;
  hoverHex: string;
}

export const ACCENT_PRESETS: AccentPreset[] = [
  {
    id: "crimson",
    label: "Sewing Lab Red",
    hex: "#D91E2A",
    hoverHex: "#B91C1C",
  },
  {
    id: "scarlet",
    label: "Atelier Scarlet",
    hex: "#E11D48",
    hoverHex: "#BE123C",
  },
  {
    id: "terracotta",
    label: "Copper Terracotta",
    hex: "#B5623C",
    hoverHex: "#964E2E",
  },
  {
    id: "emerald",
    label: "Eco Leaf",
    hex: "#15803D",
    hoverHex: "#166534",
  },
  {
    id: "cobalt",
    label: "Studio Cobalt",
    hex: "#1D4ED8",
    hoverHex: "#1E40AF",
  },
];

interface ThemeContextValue {
  mode: ThemeMode;
  setMode: (mode: ThemeMode) => void;
  toggleMode: () => void;
  accent: AccentPreset;
  setAccentById: (id: string) => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

const STORAGE_MODE_KEY = "sewinglab_theme_mode_v1";
const STORAGE_ACCENT_KEY = "sewinglab_theme_accent_v1";

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [mode, setMode] = useState<ThemeMode>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_MODE_KEY);
      if (saved === "dark" || saved === "light") return saved;
    } catch {
      // ignore storage errors
    }
    return "light";
  });

  const [accentId, setAccentId] = useState<string>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_ACCENT_KEY);
      if (saved && ACCENT_PRESETS.some((p) => p.id === saved)) return saved;
    } catch {
      // ignore storage errors
    }
    return "crimson";
  });

  const accent =
    ACCENT_PRESETS.find((p) => p.id === accentId) ?? ACCENT_PRESETS[0];

  useEffect(() => {
    const root = document.documentElement;
    if (mode === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    try {
      localStorage.setItem(STORAGE_MODE_KEY, mode);
    } catch {
      // ignore
    }
  }, [mode]);

  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty("--sl-accent", accent.hex);
    root.style.setProperty("--sl-accent-hover", accent.hoverHex);
    try {
      localStorage.setItem(STORAGE_ACCENT_KEY, accent.id);
    } catch {
      // ignore
    }
  }, [accent]);

  const toggleMode = () => {
    setMode((prev) => (prev === "light" ? "dark" : "light"));
  };

  return (
    <ThemeContext.Provider
      value={{
        mode,
        setMode,
        toggleMode,
        accent,
        setAccentById: setAccentId,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error("useTheme must be used inside ThemeProvider");
  }
  return ctx;
}
