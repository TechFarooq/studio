'use client';

import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart';
import { CartesianGrid, Line, LineChart, XAxis, YAxis } from 'recharts';

const chartData = [
  { time: '50 min', density: 186 },
  { time: '45 min', density: 305 },
  { time: '40 min', density: 237 },
  { time: '35 min', density: 273 },
  { time: '30 min', density: 209 },
  { time: '25 min', density: 214 },
  { time: '20 min', density: 342 },
  { time: '15 min', density: 129 },
  { time: '10 min', density: 312 },
  { time: '5 min', density: 287 },
  { time: 'Now', density: 355 },
];

const chartConfig = {
  density: {
    label: 'People',
    color: 'hsl(var(--primary))',
  },
};

export default function DashboardChart() {
  return (
    <ChartContainer config={chartConfig} className="h-[300px] w-full">
      <LineChart
        accessibilityLayer
        data={chartData}
        margin={{
          left: 12,
          right: 12,
        }}
      >
        <CartesianGrid vertical={false} />
        <XAxis
          dataKey="time"
          tickLine={false}
          axisLine={false}
          tickMargin={8}
          tickFormatter={(value) => value}
        />
        <YAxis
          tickLine={false}
          axisLine={false}
          tickMargin={8}
          tickCount={6}
          domain={[0, 400]}
        />
        <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
        <Line
          dataKey="density"
          type="natural"
          stroke="hsl(var(--primary))"
          strokeWidth={2}
          dot={false}
        />
      </LineChart>
    </ChartContainer>
  );
}
