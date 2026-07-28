"use client";

import {
  ResponsiveContainer,
  LineChart,
  Line,
} from "recharts";

interface SparklineChartProps {
  data: number[];
  color?: string;
  height?: number;
  width?: number | string;
}

export function SparklineChart({
  data,
  color = "#00E5A0",
  height = 32,
  width = "100%",
}: SparklineChartProps) {
  const chartData = data.map((value, index) => ({ index, value }));

  return (
    <div style={{ width, height }}>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={chartData}>
          <Line
            type="monotone"
            dataKey="value"
            stroke={color}
            strokeWidth={1.5}
            dot={false}
            isAnimationActive={true}
            animationDuration={1000}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
