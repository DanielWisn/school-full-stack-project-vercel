"use client";

import { cn } from "@/lib/utils";
import type { Season } from "@/lib/types";

type SeasonOption = {
  value: Season;
  label: string;
  icon: string;
};

const SEASON_OPTIONS: SeasonOption[] = [
  { value: "spring", label: "Spring", icon: "Spr" },
  { value: "summer", label: "Summer", icon: "Sum" },
  { value: "autumn", label: "Autumn", icon: "Aut" },
  { value: "winter", label: "Winter", icon: "Win" },
];

type SeasonSelectorProps = {
  value: Season | undefined;
  onChange: (season: Season) => void;
  error?: string;
};

export function SeasonSelector({ value, onChange, error }: SeasonSelectorProps) {
  return (
    <div className="flex flex-col gap-2">
      <div className="grid grid-cols-4 gap-2">
        {SEASON_OPTIONS.map((season) => (
          <button
            key={season.value}
            type="button"
            onClick={() => onChange(season.value)}
            className={cn(
              "flex flex-col items-center gap-1 rounded-lg border-2 px-3 py-3 text-sm font-medium transition-all",
              "hover:border-primary hover:bg-primary/5 focus:outline-none focus:ring-2 focus:ring-ring",
              "active:scale-95",
              value === season.value
                ? "border-primary bg-primary/10 text-primary"
                : "border-border bg-card text-muted-foreground"
            )}
            aria-pressed={value === season.value}
            aria-label={`Select ${season.label}`}
          >
            <span className="text-xs font-bold uppercase tracking-wider">
              {season.icon}
            </span>
            <span className="text-xs">{season.label}</span>
          </button>
        ))}
      </div>
      {error && (
        <p className="text-sm font-medium text-destructive">{error}</p>
      )}
    </div>
  );
}
