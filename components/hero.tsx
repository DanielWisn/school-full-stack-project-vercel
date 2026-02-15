import { ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { parkStats } from "@/lib/data";
import { formatParkInfo } from "@/lib/types";

export function Hero() {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/images/hero.jpg')" }}
        aria-hidden="true"
      />
      <div className="absolute inset-0 bg-foreground/50" aria-hidden="true" />

      <div className="relative z-10 container mx-auto flex flex-col items-center px-4 py-32 text-center md:px-8">
        <p className="animate-fade-in-up mb-4 text-sm font-medium uppercase tracking-[0.25em] text-background/80">
          {"UNESCO World Heritage Site \u00B7 Est. "}
          {parkStats.established}
        </p>

        <h1 className="animate-fade-in-up font-serif text-4xl font-bold leading-tight text-background sm:text-5xl md:text-6xl lg:text-7xl text-balance">
          Bialowieza National Park
        </h1>

        <p className="animate-fade-in-up mt-6 max-w-2xl text-lg leading-relaxed text-background/90 md:text-xl text-pretty">
          {
            "Step into Europe's last primeval forest. Home to ancient oaks, the majestic European bison, and over "
          }
          {formatParkInfo(parkStats.species)}
          {" species of flora and fauna."}
        </p>

        <div className="animate-fade-in-up mt-10 flex flex-col gap-4 sm:flex-row">
          <a href="#wildlife">
            <Button
              size="lg"
              className="text-base transition-transform hover:scale-105 active:scale-95"
            >
              Explore Wildlife
            </Button>
          </a>
          <a href="#booking">
            <Button
              size="lg"
              variant="outline"
              className="border-background/50 text-background bg-transparent hover:bg-background/10 hover:text-background text-base transition-transform hover:scale-105 active:scale-95"
            >
              Book a Visit
            </Button>
          </a>
        </div>

        <div className="mt-16 grid grid-cols-2 gap-6 rounded-lg bg-background/10 px-8 py-6 backdrop-blur-sm sm:grid-cols-4 sm:gap-10">
          <div className="flex flex-col items-center">
            <span className="font-serif text-2xl font-bold text-background md:text-3xl">
              {formatParkInfo(parkStats.area)}
            </span>
            <span className="mt-1 text-xs uppercase tracking-wider text-background/70">
              Hectares
            </span>
          </div>
          <div className="flex flex-col items-center">
            <span className="font-serif text-2xl font-bold text-background md:text-3xl">
              {parkStats.established}
            </span>
            <span className="mt-1 text-xs uppercase tracking-wider text-background/70">
              Established
            </span>
          </div>
          <div className="flex flex-col items-center">
            <span className="font-serif text-2xl font-bold text-background md:text-3xl">
              {formatParkInfo(parkStats.species)}
            </span>
            <span className="mt-1 text-xs uppercase tracking-wider text-background/70">
              Species
            </span>
          </div>
          <div className="flex flex-col items-center">
            <span className="font-serif text-2xl font-bold text-background md:text-3xl">
              {parkStats.unescoYear}
            </span>
            <span className="mt-1 text-xs uppercase tracking-wider text-background/70">
              UNESCO
            </span>
          </div>
        </div>
      </div>

      <a
        href="#wildlife"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce text-background/70 transition-colors hover:text-background"
        aria-label="Scroll to wildlife section"
      >
        <ChevronDown className="h-8 w-8" />
      </a>
    </section>
  );
}
