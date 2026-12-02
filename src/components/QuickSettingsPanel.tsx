import { useEffect } from "react";
import { Sun, Moon, Eye, Type, Sparkles, X } from "lucide-react";

export type ThemeMode = "light" | "dark";
export type TextScale = "std" | "lg" | "xl";

export interface AccessibilitySettings {
  theme: ThemeMode;
  textScale: TextScale;
  highContrast: boolean;
  reduceMotion: boolean;
}

interface QuickSettingsPanelProps {
  isOpen: boolean;
  onClose: () => void;
  settings: AccessibilitySettings;
  onUpdate: (next: AccessibilitySettings) => void;
}

export function QuickSettingsPanel({
  isOpen,
  onClose,
  settings,
  onUpdate,
}: QuickSettingsPanelProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end md:items-start md:justify-end bg-black/50 backdrop-blur-xs p-0 md:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quick-settings-title"
      onClick={onClose}
    >
      <div
        className="w-full md:w-[400px] bg-surface text-ink rounded-t-3xl md:rounded-3xl border border-line shadow-oneui-lg p-6 space-y-6"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Mobile One UI Sheet Handle */}
        <div className="w-10 h-1.5 bg-surface-3 rounded-full mx-auto md:hidden" />

        <div className="flex items-center justify-between gap-4">
          <div>
            <h2
              id="quick-settings-title"
              className="text-lg font-bold tracking-tight"
            >
              Display &amp; Accessibility
            </h2>
            <p className="text-sm text-ink-2">
              One UI reading and contrast preferences
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close display and accessibility panel"
            className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-full bg-surface-2 text-ink-2 hover:bg-surface-3 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Theme Switch */}
        <div className="space-y-2.5">
          <span className="block text-sm font-semibold text-ink-2">
            Appearance
          </span>
          <div className="grid grid-cols-2 gap-2 p-1.5 rounded-full bg-surface-2">
            <button
              type="button"
              onClick={() => onUpdate({ ...settings, theme: "light" })}
              aria-pressed={settings.theme === "light"}
              className={`min-h-[44px] flex items-center justify-center gap-2 rounded-full text-sm font-semibold transition-colors whitespace-nowrap shrink-0 ${
                settings.theme === "light"
                  ? "bg-surface text-ink shadow-oneui"
                  : "text-ink-2 hover:text-ink "
              }`}
            >
              <Sun className="w-4 h-4" />
              <span>Light Mode</span>
            </button>
            <button
              type="button"
              onClick={() => onUpdate({ ...settings, theme: "dark" })}
              aria-pressed={settings.theme === "dark"}
              className={`min-h-[44px] flex items-center justify-center gap-2 rounded-full text-sm font-semibold transition-colors whitespace-nowrap shrink-0 ${
                settings.theme === "dark"
                  ? "bg-oneui text-white shadow-oneui"
                  : "text-ink-2 hover:text-ink "
              }`}
            >
              <Moon className="w-4 h-4" />
              <span>Dark Mode</span>
            </button>
          </div>
        </div>

        {/* Font Size Scale */}
        <div className="space-y-2.5">
          <div className="flex items-center gap-2 text-sm font-semibold text-ink-2">
            <Type className="w-4 h-4 text-oneui" />
            <span>Text Size</span>
          </div>
          <div className="grid grid-cols-3 gap-2 p-1.5 rounded-full bg-surface-2">
            {(
              [
                { id: "std", label: "Standard" },
                { id: "lg", label: "Large" },
                { id: "xl", label: "Extra Large" },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => onUpdate({ ...settings, textScale: opt.id })}
                aria-pressed={settings.textScale === opt.id}
                className={`min-h-[44px] px-2 rounded-full text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  settings.textScale === opt.id
                    ? "bg-surface text-oneui shadow-oneui"
                    : "text-ink-2 hover:text-ink "
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Accessibility Toggles */}
        <div className="space-y-3 pt-1">
          <button
            type="button"
            role="switch"
            aria-checked={settings.highContrast}
            onClick={() =>
              onUpdate({ ...settings, highContrast: !settings.highContrast })
            }
            className="w-full min-h-[56px] flex items-center justify-between gap-4 px-4 py-3 rounded-2xl bg-surface-2 border border-line text-left hover:border-surface-3 transition-colors"
          >
            <div className="flex items-center gap-3">
              <Eye className="w-5 h-5 text-oneui shrink-0" />
              <div>
                <div className="text-sm font-semibold">
                  High Contrast Outlines
                </div>
                <div className="text-xs text-ink-2">
                  Stronger focus rings and crisp borders
                </div>
              </div>
            </div>
            <span
              className={`w-12 h-7 rounded-full p-1 transition-colors shrink-0 flex items-center ${
                settings.highContrast
                  ? "bg-oneui justify-end"
                  : "bg-slate-300 dark:bg-surface-3 justify-start"
              }`}
            >
              <span className="w-5 h-5 rounded-full bg-white shadow-xs" />
            </span>
          </button>

          <button
            type="button"
            role="switch"
            aria-checked={settings.reduceMotion}
            onClick={() =>
              onUpdate({ ...settings, reduceMotion: !settings.reduceMotion })
            }
            className="w-full min-h-[56px] flex items-center justify-between gap-4 px-4 py-3 rounded-2xl bg-surface-2 border border-line text-left hover:border-surface-3 transition-colors"
          >
            <div className="flex items-center gap-3">
              <Sparkles className="w-5 h-5 text-oneui shrink-0" />
              <div>
                <div className="text-sm font-semibold">Reduce Motion</div>
                <div className="text-xs text-ink-2">
                  Minimize transitions for steady focus
                </div>
              </div>
            </div>
            <span
              className={`w-12 h-7 rounded-full p-1 transition-colors shrink-0 flex items-center ${
                settings.reduceMotion
                  ? "bg-oneui justify-end"
                  : "bg-slate-300 dark:bg-surface-3 justify-start"
              }`}
            >
              <span className="w-5 h-5 rounded-full bg-white shadow-xs" />
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
