"use client";

import * as React from "react";
import { TreePine, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { label: "Wildlife", href: "#wildlife" },
  { label: "Trails", href: "#trails" },
  { label: "Statistics", href: "#stats" },
  { label: "Visit", href: "#booking" },
] as const;

export function Navbar() {
  const [isScrolled, setIsScrolled] = React.useState<boolean>(false);
  const [isMobileOpen, setIsMobileOpen] = React.useState<boolean>(false);

  React.useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        isScrolled
          ? "bg-background/95 backdrop-blur-sm border-b shadow-sm"
          : "bg-transparent"
      )}
    >
      <nav className="container mx-auto flex items-center justify-between px-4 py-4 md:px-8">
        <a
          href="#"
          className="group flex items-center gap-2"
          aria-label="Bialowieza National Park home"
        >
          <TreePine
            className={cn(
              "h-6 w-6 transition-transform duration-300 group-hover:scale-110",
              isScrolled ? "text-primary" : "text-background"
            )}
          />
          <span
            className={cn(
              "font-serif text-lg font-bold tracking-tight transition-colors",
              isScrolled ? "text-foreground" : "text-background"
            )}
          >
            Bialowieza
          </span>
        </a>

        <ul className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className={cn(
                  "text-sm font-medium transition-colors hover:text-primary focus:text-primary focus:outline-none",
                  isScrolled
                    ? "text-foreground"
                    : "text-background/90 hover:text-background"
                )}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <a href="#booking" className="hidden md:block">
          <Button
            variant={isScrolled ? "default" : "outline"}
            className={cn(
              "transition-all hover:scale-105 active:scale-95",
              !isScrolled &&
                "border-background/50 text-background bg-transparent hover:bg-background/10 hover:text-background"
            )}
          >
            Plan Your Visit
          </Button>
        </a>

        <button
          type="button"
          className={cn(
            "md:hidden p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-ring",
            isScrolled ? "text-foreground" : "text-background"
          )}
          onClick={() => setIsMobileOpen(!isMobileOpen)}
          aria-label="Toggle navigation menu"
          aria-expanded={isMobileOpen}
        >
          {isMobileOpen ? (
            <X className="h-6 w-6" />
          ) : (
            <Menu className="h-6 w-6" />
          )}
        </button>
      </nav>

      {isMobileOpen && (
        <div className="border-t bg-background/95 backdrop-blur-sm md:hidden">
          <ul className="flex flex-col items-center gap-4 px-4 py-6">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-base font-medium text-foreground transition-colors hover:text-primary"
                  onClick={() => setIsMobileOpen(false)}
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <a href="#booking" onClick={() => setIsMobileOpen(false)}>
                <Button>Plan Your Visit</Button>
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
