"use client";

import { MoonIcon, SunIcon } from "@radix-ui/react-icons";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";
import { ExternalLink } from "lucide-react";
import Link from "next/link";

export function Navbar() {
  const { setTheme, theme } = useTheme();

  return (
    <nav className="flex items-center justify-between p-4 bg-background">
      <div className="flex items-center space-x-2">
        <h1 className="text-xl font-bold">Jadwal Imsakiyah 2025</h1>
      </div>
      <div className="flex items-center space-x-4">
        <Link
          href="https://equran.id/apidev/imsakiyah"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center space-x-1 text-sm font-medium hover:underline"
        >
          <ExternalLink className="h-4 w-4" />
          <span>API Imsakiyah</span>
        </Link>
        <Button
          variant="outline"
          size="icon"
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
        >
          <SunIcon className="h-[1.2rem] w-[1.2rem] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
          <MoonIcon className="absolute h-[1.2rem] w-[1.2rem] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
          <span className="sr-only">Toggle theme</span>
        </Button>
      </div>
    </nav>
  );
}
