"use client";

const tickerText =
  "BALLOON ARCHES · ORGANIC GARLANDS · CEILING INSTALLS · CUSTOM PRINTS · EVENT STYLING · FLORAL ACCENTS · ";

export function MarqueeTicker() {
  const repeated = tickerText.repeat(4);

  return (
    <div
      className="ticker-wrap overflow-hidden py-4"
      style={{ backgroundColor: "var(--gold)" }}
    >
      <div className="animate-marquee whitespace-nowrap flex items-center">
        <span
          className="text-sm font-bold tracking-widest uppercase"
          style={{ color: "var(--charcoal)" }}
        >
          {repeated}
          {repeated}
        </span>
      </div>
    </div>
  );
}
