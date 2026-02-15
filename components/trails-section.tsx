"use client";

import * as React from "react";
import Image from "next/image";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { trailsData } from "@/lib/data";
import type { DifficultyLevel, Trail } from "@/lib/types";
import { cn } from "@/lib/utils";

const DIFFICULTY_COLORS: Record<DifficultyLevel, string> = {
  easy: "bg-primary/20 text-primary border-primary/30",
  moderate: "bg-accent/20 text-accent border-accent/30",
  hard: "bg-destructive/20 text-destructive border-destructive/30",
};

export function TrailsSection() {
  const tableRef = React.useRef<HTMLDivElement>(null);

  return (
    <section
      id="trails"
      className="bg-card py-20 md:py-28"
      aria-labelledby="trails-heading"
    >
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <div className="relative aspect-[4/3] overflow-hidden rounded-lg">
            <Image
              src="/images/trail.jpg"
              alt="Scenic hiking trail through Bialowieza ancient forest"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>

          <div>
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-muted-foreground">
              Explore
            </p>
            <h2
              id="trails-heading"
              className="mt-2 font-serif text-3xl font-bold text-foreground md:text-4xl text-balance"
            >
              Hiking Trails
            </h2>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-muted-foreground">
              From gentle strolls to challenging full-day adventures, our trails
              bring you deep into the heart of the primeval forest.
            </p>

            <div ref={tableRef} className="mt-8">
              <TooltipProvider>
                <Table>
                  <TableHeader>
                    <TableRow className="hover:bg-transparent">
                      <TableHead className="text-foreground">Trail</TableHead>
                      <TableHead className="text-foreground">Length</TableHead>
                      <TableHead className="text-foreground">
                        Difficulty
                      </TableHead>
                      <TableHead className="text-right text-foreground">
                        Elevation
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {trailsData.map((trail: Trail) => (
                      <Tooltip key={trail.id}>
                        <TooltipTrigger asChild>
                          <TableRow className="cursor-help transition-colors hover:bg-muted/50">
                            <TableCell className="font-medium text-foreground">
                              {trail.name}
                            </TableCell>
                            <TableCell className="text-muted-foreground">
                              {trail.lengthKm} km
                            </TableCell>
                            <TableCell>
                              <Badge
                                variant="outline"
                                className={cn(
                                  "capitalize",
                                  DIFFICULTY_COLORS[trail.difficulty]
                                )}
                              >
                                {trail.difficulty}
                              </Badge>
                            </TableCell>
                            <TableCell className="text-right text-muted-foreground">
                              {trail.elevation}m
                            </TableCell>
                          </TableRow>
                        </TooltipTrigger>
                        <TooltipContent
                          side="bottom"
                          className="max-w-xs bg-popover text-popover-foreground"
                        >
                          <p className="font-medium">{trail.name}</p>
                          <p className="mt-1 text-xs text-muted-foreground">
                            {trail.description}
                          </p>
                          <p className="mt-1 text-xs text-muted-foreground">
                            {"Seasons: "}
                            {trail.season.join(", ")}
                          </p>
                        </TooltipContent>
                      </Tooltip>
                    ))}
                  </TableBody>
                </Table>
              </TooltipProvider>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
