const ITEMS = [
  "PRIMEVAL FOREST",
  "EUROPEAN BISON",
  "UNESCO HERITAGE",
  "ANCIENT OAKS",
  "WILDLIFE RESERVE",
  "BIRDWATCHING",
  "GUIDED TOURS",
  "CONSERVATION",
];

export function MarqueeBanner() {
  const content = ITEMS.join(" \u2022\u2022\u2022 ");

  return (
    <div
      className="overflow-hidden bg-primary py-3"
      role="marquee"
      aria-label="Park highlights"
    >
      <div className="animate-marquee flex whitespace-nowrap">
        <span className="mx-4 text-xs font-semibold uppercase tracking-[0.2em] text-primary-foreground">
          {content}
          {" \u2022\u2022\u2022 "}
          {content}
          {" \u2022\u2022\u2022 "}
        </span>
      </div>
    </div>
  );
}
