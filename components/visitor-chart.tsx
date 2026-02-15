"use client";

import {
  Area,
  AreaChart,
  CartesianGrid,
  XAxis,
  YAxis,
} from "recharts";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";
import { visitorData } from "@/lib/data";

const chartConfig: ChartConfig = {
  visitors: {
    label: "This Year",
    color: "hsl(var(--chart-1))",
  },
  previousYear: {
    label: "Last Year",
    color: "hsl(var(--chart-2))",
  },
};

export function VisitorChart() {
  return (
    <section
      id="stats"
      className="bg-background py-20 md:py-28"
      aria-labelledby="stats-heading"
    >
      <div className="container mx-auto px-4 md:px-8">
        <div className="mb-12 text-center md:mb-16">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-muted-foreground">
            Park Data
          </p>
          <h2
            id="stats-heading"
            className="mt-2 font-serif text-3xl font-bold text-foreground md:text-4xl lg:text-5xl text-balance"
          >
            Visitor Statistics
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-muted-foreground text-pretty">
            Monthly visitor counts comparing this year to last year, showing
            peak season patterns and growth trends.
          </p>
        </div>

        <div className="mx-auto max-w-4xl rounded-lg border bg-card p-4 md:p-6">
          <ChartContainer config={chartConfig} className="aspect-[2/1] w-full">
            <AreaChart
              data={visitorData}
              margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
            >
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis
                dataKey="month"
                tickLine={false}
                axisLine={false}
                tickMargin={8}
              />
              <YAxis
                tickLine={false}
                axisLine={false}
                tickMargin={8}
                tickFormatter={(value: number) =>
                  value >= 1000 ? `${(value / 1000).toFixed(0)}k` : `${value}`
                }
              />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Area
                type="monotone"
                dataKey="previousYear"
                stroke="var(--color-previousYear)"
                fill="var(--color-previousYear)"
                fillOpacity={0.1}
                strokeWidth={2}
              />
              <Area
                type="monotone"
                dataKey="visitors"
                stroke="var(--color-visitors)"
                fill="var(--color-visitors)"
                fillOpacity={0.2}
                strokeWidth={2}
              />
            </AreaChart>
          </ChartContainer>
        </div>
      </div>
    </section>
  );
}
