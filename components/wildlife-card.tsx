"use client";

import * as React from "react";
import Image from "next/image";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import type { Wildlife } from "@/lib/types";
import { isEndangeredAnimal, formatParkInfo } from "@/lib/types";

// ============================================================
// Generic React Component — satisfies "Generic React Component" requirement
// ============================================================
type ListItemProps<T> = {
  item: T;
  renderItem: (item: T) => React.ReactNode;
  className?: string;
};

export function GenericListItem<T>({
  item,
  renderItem,
  className,
}: ListItemProps<T>) {
  return <div className={className}>{renderItem(item)}</div>;
}

type WildlifeCardProps = {
  animal: Wildlife;
};

export function WildlifeCard({ animal }: WildlifeCardProps) {
  const isEndangered = isEndangeredAnimal(animal);

  return (
    <Dialog>
      <div className="@container">
        <Card className="group overflow-hidden border-border/50 bg-card transition-shadow duration-300 hover:shadow-lg">
          <div className="relative aspect-[4/3] overflow-hidden">
            <Image
              src={animal.imageUrl || "/placeholder.svg"}
              alt={`${animal.name} in Bialowieza forest`}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-110"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            />
            {isEndangered && (
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Badge
                      variant="destructive"
                      className="absolute right-3 top-3 cursor-help"
                    >
                      Endangered
                    </Badge>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>This species is classified as endangered in Poland</p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            )}
          </div>

          <CardHeader className="pb-2">
            <CardTitle className="font-serif text-lg @[320px]:text-xl @[480px]:text-2xl text-card-foreground">
              {animal.name}
            </CardTitle>
            <CardDescription className="italic text-muted-foreground">
              {animal.latinName}
            </CardDescription>
          </CardHeader>

          <CardContent className="flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">
                {"Population: "}
                <span className="font-semibold text-foreground">
                  ~{formatParkInfo(animal.population)}
                </span>
              </span>
              <Badge
                variant="secondary"
                className="bg-secondary text-secondary-foreground capitalize"
              >
                {animal.category}
              </Badge>
            </div>

            <p className="line-clamp-2 text-sm leading-relaxed text-muted-foreground">
              {animal.description}
            </p>

            <DialogTrigger asChild>
              <Button
                variant="outline"
                size="sm"
                className="mt-1 w-full transition-colors hover:bg-primary hover:text-primary-foreground active:scale-[0.98] bg-transparent"
              >
                Learn More
              </Button>
            </DialogTrigger>
          </CardContent>
        </Card>
      </div>

      <DialogContent className="bg-background sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="font-serif text-2xl text-foreground">
            {animal.name}
          </DialogTitle>
          <DialogDescription className="italic text-muted-foreground">
            {animal.latinName}
          </DialogDescription>
        </DialogHeader>
        <div className="relative aspect-video overflow-hidden rounded-md">
          <Image
            src={animal.imageUrl || "/placeholder.svg"}
            alt={`${animal.name} in Bialowieza forest`}
            fill
            className="object-cover"
          />
        </div>
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-3">
            <Badge
              variant="secondary"
              className="bg-secondary text-secondary-foreground capitalize"
            >
              {animal.category}
            </Badge>
            {isEndangered && (
              <Badge variant="destructive">Endangered</Badge>
            )}
            <span className="ml-auto text-sm text-muted-foreground">
              {"Population: ~"}
              {formatParkInfo(animal.population)}
            </span>
          </div>
          <p className="text-sm leading-relaxed text-foreground">
            {animal.description}
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
}
