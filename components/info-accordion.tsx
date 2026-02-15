"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { ChevronDown } from "lucide-react";

type AccordionContextValue = {
  openItems: Set<string>;
  toggleItem: (id: string) => void;
};

const AccordionContext = React.createContext<AccordionContextValue | null>(null);

function useAccordionContext(): AccordionContextValue {
  const context = React.useContext(AccordionContext);
  if (!context) {
    throw new Error(
      "InfoAccordion compound components must be used within InfoAccordion.Root"
    );
  }
  return context;
}

type ItemContextValue = { id: string };
const ItemContext = React.createContext<ItemContextValue | null>(null);

function useItemContext(): ItemContextValue {
  const context = React.useContext(ItemContext);
  if (!context) {
    throw new Error(
      "InfoAccordion.Trigger and InfoAccordion.Content must be used within InfoAccordion.Item"
    );
  }
  return context;
}

function Root({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const [openItems, setOpenItems] = React.useState<Set<string>>(new Set());

  const toggleItem = React.useCallback((id: string) => {
    setOpenItems((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  }, []);

  return (
    <AccordionContext.Provider value={{ openItems, toggleItem }}>
      <div className={cn("flex flex-col divide-y divide-border", className)}>
        {children}
      </div>
    </AccordionContext.Provider>
  );
}

function Item({
  id,
  children,
  className,
}: {
  id: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <ItemContext.Provider value={{ id }}>
      <div className={cn("py-0", className)}>{children}</div>
    </ItemContext.Provider>
  );
}

function Trigger({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const { openItems, toggleItem } = useAccordionContext();
  const { id } = useItemContext();
  const isOpen = openItems.has(id);

  return (
    <button
      type="button"
      onClick={() => toggleItem(id)}
      className={cn(
        "flex w-full items-center justify-between py-5 text-left text-base font-medium text-foreground transition-colors hover:text-primary focus:outline-none focus:text-primary",
        className
      )}
      aria-expanded={isOpen}
      aria-controls={`accordion-content-${id}`}
    >
      {children}
      <ChevronDown
        className={cn(
          "h-5 w-5 shrink-0 text-muted-foreground transition-transform duration-200",
          isOpen && "rotate-180"
        )}
      />
    </button>
  );
}

// --- Content ---
function Content({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const { openItems } = useAccordionContext();
  const { id } = useItemContext();
  const isOpen = openItems.has(id);

  return (
    <div
      id={`accordion-content-${id}`}
      className={cn(
        "overflow-hidden transition-all duration-200",
        isOpen ? "max-h-96 pb-5 opacity-100" : "max-h-0 opacity-0",
        className
      )}
      role="region"
      aria-hidden={!isOpen}
    >
      <div className="text-sm leading-relaxed text-muted-foreground">
        {children}
      </div>
    </div>
  );
}

// --- Export as compound component ---
export const InfoAccordion = {
  Root,
  Item,
  Trigger,
  Content,
};
