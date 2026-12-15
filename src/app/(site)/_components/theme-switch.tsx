"use client";
import { Check, Palette } from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { useTheme } from "@/components/ui/theme";
import { themes, type ThemeName } from "@/components/ui/themes";
import { cn } from "@/components/ui/utils";

const choices: ThemeName[] = ["nebula", "borealis", "ember", "obsidian", "iris", "lagoon", "dawn", "copper"];

/** Lets visitors try native-kit's gradient themes on this site. */
export function ThemeSwitch() {
  const { theme, setTheme } = useTheme();
  return (
    <Popover>
      <PopoverTrigger aria-label="Change theme" className="grid size-9 place-items-center rounded-lg text-muted-foreground transition-colors hover:bg-accent hover:text-foreground">
        <Palette className="size-[18px]" />
      </PopoverTrigger>
      <PopoverContent align="end" className="w-64 p-3">
        <p className="mb-2 text-xs text-muted-foreground">Themes from native-kit, my UI library</p>
        <div role="radiogroup" aria-label="Theme" className="grid grid-cols-4 gap-2">
          {choices.map((n) => {
            const g = themes[n].gradient;
            return (
              <button
                key={n}
                type="button"
                role="radio"
                aria-checked={theme === n}
                aria-label={n}
                title={n}
                onClick={() => setTheme(n)}
                className={cn(
                  "relative grid aspect-square place-items-center rounded-xl ring-offset-2 ring-offset-background transition-transform hover:scale-105",
                  theme === n && "ring-2 ring-foreground"
                )}
                style={{ backgroundImage: `linear-gradient(135deg, ${g.from}, ${g.via}, ${g.to})` }}
              >
                {theme === n ? <Check className="size-4" style={{ color: g.foreground }} /> : null}
              </button>
            );
          })}
        </div>
      </PopoverContent>
    </Popover>
  );
}
