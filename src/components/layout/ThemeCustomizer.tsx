import { useState, useRef, useEffect } from "react";
import { Sun, Moon, Palette, Check } from "lucide-react";
import { useTheme, ACCENT_PRESETS } from "@/context/ThemeContext";
import { cn } from "@/lib/utils";

export function ThemeCustomizer() {
  const { mode, setMode, accent, setAccentById } = useTheme();
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        panelRef.current &&
        !panelRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div ref={panelRef} className="relative flex items-center">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label="Open theme and accent settings"
        aria-expanded={open}
        className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-neutral-300 bg-white/90 text-neutral-800 transition-colors hover:border-neutral-950 hover:bg-neutral-100 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-200 dark:hover:border-white cursor-pointer"
      >
        <Palette className="h-4 w-4 text-[var(--sl-accent)]" />
      </button>

      {open && (
        <div
          role="dialog"
          aria-label="Global Theme Settings"
          className="absolute right-0 top-full mt-2 w-64 rounded-md border border-neutral-200 bg-white p-4 shadow-xl dark:border-neutral-800 dark:bg-[#141414] z-50 space-y-4"
        >
          <div className="flex items-center justify-between border-b border-neutral-200 pb-2.5 dark:border-neutral-800">
            <span className="font-display text-xs font-semibold tracking-wider text-neutral-950 uppercase dark:text-white">
              Theme Settings
            </span>
            <span
              className="h-2.5 w-2.5 rounded-full"
              style={{ backgroundColor: accent.hex }}
            />
          </div>

          {/* Dark / Light Mode Toggle */}
          <div className="space-y-2">
            <p className="text-[11px] font-medium text-neutral-500 dark:text-neutral-400">
              Surface Mode
            </p>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setMode("light")}
                className={cn(
                  "flex items-center justify-center gap-1.5 rounded-md border px-3 py-2 text-xs font-medium transition-colors cursor-pointer",
                  mode === "light"
                    ? "border-[var(--sl-accent)] bg-[var(--sl-accent)] text-white"
                    : "border-neutral-200 bg-white text-neutral-700 hover:border-neutral-900 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-300"
                )}
              >
                <Sun className="h-3.5 w-3.5" />
                Light
              </button>
              <button
                type="button"
                onClick={() => setMode("dark")}
                className={cn(
                  "flex items-center justify-center gap-1.5 rounded-md border px-3 py-2 text-xs font-medium transition-colors cursor-pointer",
                  mode === "dark"
                    ? "border-[var(--sl-accent)] bg-[var(--sl-accent)] text-white"
                    : "border-neutral-200 bg-white text-neutral-700 hover:border-neutral-900 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-300"
                )}
              >
                <Moon className="h-3.5 w-3.5" />
                Dark
              </button>
            </div>
          </div>

          {/* Global Accent Color Switcher */}
          <div className="space-y-2">
            <p className="text-[11px] font-medium text-neutral-500 dark:text-neutral-400">
              Global Accent Color
            </p>
            <div className="space-y-1.5">
              {ACCENT_PRESETS.map((preset) => {
                const selected = preset.id === accent.id;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => setAccentById(preset.id)}
                    className={cn(
                      "flex w-full items-center justify-between rounded-md border px-2.5 py-1.5 text-xs transition-colors cursor-pointer",
                      selected
                        ? "border-neutral-950 bg-neutral-100 font-medium text-neutral-950 dark:border-white dark:bg-neutral-800 dark:text-white"
                        : "border-transparent text-neutral-600 hover:bg-neutral-50 dark:text-neutral-400 dark:hover:bg-neutral-900"
                    )}
                  >
                    <span className="flex items-center gap-2">
                      <span
                        className="h-3.5 w-3.5 rounded-full border border-black/15 shrink-0"
                        style={{ backgroundColor: preset.hex }}
                      />
                      <span>{preset.label}</span>
                    </span>
                    {selected && (
                      <Check className="h-3.5 w-3.5 text-[var(--sl-accent)]" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
