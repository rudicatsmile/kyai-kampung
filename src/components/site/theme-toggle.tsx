"use client";

import * as React from "react";
import { Monitor, Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useTranslations } from "next-intl";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export function ThemeToggle({
  forceIndonesian = false,
}: {
  forceIndonesian?: boolean;
}) {
  const { theme, setTheme } = useTheme();
  const t = useTranslations("nav");
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  const currentTheme = mounted && theme ? theme : "system";
  const label = forceIndonesian ? "Tema tampilan" : t("themeLabel");
  const lightText = forceIndonesian ? "Terang" : t("themeLight");
  const darkText = forceIndonesian ? "Gelap" : t("themeDark");
  const systemText = forceIndonesian ? "Ikuti Perangkat" : t("themeSystem");

  return (
    <Select value={currentTheme} onValueChange={setTheme}>
      <SelectTrigger
        aria-label={label}
        className="w-auto min-w-36 gap-2 bg-card text-sm"
      >
        <SelectValue />
      </SelectTrigger>
      <SelectContent align="end">
        <SelectItem value="light">
          <span className="inline-flex items-center gap-2">
            <Sun className="h-4 w-4" aria-hidden="true" />
            <span>{lightText}</span>
          </span>
        </SelectItem>
        <SelectItem value="dark">
          <span className="inline-flex items-center gap-2">
            <Moon className="h-4 w-4" aria-hidden="true" />
            <span>{darkText}</span>
          </span>
        </SelectItem>
        <SelectItem value="system">
          <span className="inline-flex items-center gap-2">
            <Monitor className="h-4 w-4" aria-hidden="true" />
            <span>{systemText}</span>
          </span>
        </SelectItem>
      </SelectContent>
    </Select>
  );
}
