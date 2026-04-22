"use client"

import { motion } from "framer-motion"
import { useState } from "react"
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts"

const timeframes = ["1D", "1W", "1M", "3M", "1Y", "ALL"]

const chartData = {
  "1D": [
    { time: "00:00", value: 120000 },
    { time: "04:00", value: 118500 },
    { time: "08:00", value: 121000 },
    { time: "12:00", value: 119800 },
    { time: "16:00", value: 123500 },
    { time: "20:00", value: 122000 },
    { time: "Now", value: 124583 },
  ],
  "1W": [
    { time: "Mon", value: 110000 },
    { time: "Tue", value: 115000 },
    { time: "Wed", value: 112000 },
    { time: "Thu", value: 118000 },
    { time: "Fri", value: 120000 },
    { time: "Sat", value: 122000 },
    { time: "Sun", value: 124583 },
  ],
  "1M": [
    { time: "Week 1", value: 95000 },
    { time: "Week 2", value: 102000 },
    { time: "Week 3", value: 98000 },
    { time: "Week 4", value: 124583 },
  ],
  "3M": [
    { time: "Jan", value: 85000 },
    { time: "Feb", value: 92000 },
    { time: "Mar", value: 105000 },
    { time: "Apr", value: 124583 },
  ],
  "1Y": [
    { time: "May", value: 45000 },
    { time: "Jul", value: 55000 },
    { time: "Sep", value: 72000 },
    { time: "Nov", value: 88000 },
    { time: "Jan", value: 95000 },
    { time: "Mar", value: 110000 },
    { time: "Apr", value: 124583 },
  ],
  "ALL": [
    { time: "2023", value: 25000 },
    { time: "Q2 23", value: 35000 },
    { time: "Q3 23", value: 45000 },
    { time: "Q4 23", value: 62000 },
    { time: "Q1 24", value: 78000 },
    { time: "Q2 24", value: 85000 },
    { time: "Q3 24", value: 95000 },
    { time: "Q4 24", value: 105000 },
    { time: "2025", value: 124583 },
  ],
}

export function PortfolioChart() {
  const [selectedTimeframe, setSelectedTimeframe] = useState("1M")
  const data = chartData[selectedTimeframe as keyof typeof chartData]

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.15 }}
      className="rounded-2xl glass p-6"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
        <h3 className="text-lg font-semibold text-foreground">Portfolio Performance</h3>
        <div className="flex items-center gap-1 p-1 rounded-lg bg-secondary/50 overflow-x-auto flex-shrink-0">
          {timeframes.map((tf) => (
            <button
              key={tf}
              onClick={() => setSelectedTimeframe(tf)}
              className={`px-2 sm:px-3 py-1.5 text-xs sm:text-sm font-medium rounded-md transition-all flex-shrink-0 ${
                selectedTimeframe === tf
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {tf}
            </button>
          ))}
        </div>
      </div>

      <div className="h-[250px] sm:h-[300px] w-full min-w-0">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="oklch(0.82 0.16 85)" stopOpacity={0.3} />
                <stop offset="95%" stopColor="oklch(0.82 0.16 85)" stopOpacity={0} />
              </linearGradient>
            </defs>
            <XAxis
              dataKey="time"
              axisLine={false}
              tickLine={false}
              tick={{ fill: "oklch(0.65 0 0)", fontSize: 12 }}
              dy={10}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fill: "oklch(0.65 0 0)", fontSize: 12 }}
              tickFormatter={(value) => `$${(value / 1000).toFixed(0)}k`}
              dx={-10}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "oklch(0.12 0.01 260)",
                border: "1px solid oklch(0.25 0.02 260)",
                borderRadius: "12px",
                padding: "12px",
              }}
              labelStyle={{ color: "oklch(0.65 0 0)", marginBottom: "4px" }}
              formatter={(value: number) => [
                `$${value.toLocaleString("en-US", { minimumFractionDigits: 2 })}`,
                "Value",
              ]}
            />
            <Area
              type="monotone"
              dataKey="value"
              stroke="oklch(0.82 0.16 85)"
              strokeWidth={2}
              fill="url(#colorValue)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  )
}
