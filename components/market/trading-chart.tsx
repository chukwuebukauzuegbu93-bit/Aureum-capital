"use client"

import { useMemo } from "react"
import { 
  ComposedChart, 
  Area, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  ResponsiveContainer,
  ReferenceLine
} from "recharts"

interface TradingChartProps {
  symbol: string
  currentPrice: number
}

// Generate realistic candlestick-like data
function generateChartData(basePrice: number, points: number = 100) {
  const data = []
  let price = basePrice * 0.95

  for (let i = 0; i < points; i++) {
    const volatility = Math.random() * 0.02 - 0.01
    const trend = i > points * 0.6 ? 0.001 : -0.0005
    
    price = price * (1 + volatility + trend)
    
    const open = price
    const high = price * (1 + Math.random() * 0.01)
    const low = price * (1 - Math.random() * 0.01)
    const close = low + Math.random() * (high - low)
    const volume = Math.random() * 1000 + 500

    const hour = (i % 24).toString().padStart(2, "0")
    const minute = ((i * 15) % 60).toString().padStart(2, "0")

    data.push({
      time: `${hour}:${minute}`,
      open,
      high,
      low,
      close,
      volume,
      price: close,
      isUp: close >= open,
    })
  }

  return data
}

export function TradingChart({ symbol, currentPrice }: TradingChartProps) {
  const chartData = useMemo(() => generateChartData(currentPrice), [currentPrice])

  const minPrice = Math.min(...chartData.map(d => d.low)) * 0.998
  const maxPrice = Math.max(...chartData.map(d => d.high)) * 1.002

  return (
    <div className="h-[280px] sm:h-[350px] lg:h-[400px] w-full bg-card p-2 sm:p-4 overflow-hidden">
      <ResponsiveContainer width="100%" height="100%">
        <ComposedChart data={chartData} margin={{ top: 5, right: 5, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="priceGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3} />
              <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0} />
            </linearGradient>
          </defs>
          
          <XAxis 
            dataKey="time" 
            axisLine={false}
            tickLine={false}
            tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 10 }}
            interval={15}
          />
          
          <YAxis 
            domain={[minPrice, maxPrice]}
            orientation="right"
            axisLine={false}
            tickLine={false}
            tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 9 }}
            tickFormatter={(value) => value.toLocaleString(undefined, { maximumFractionDigits: 0 })}
            width={45}
          />
          
          <Tooltip 
            content={({ active, payload }) => {
              if (active && payload && payload.length) {
                const data = payload[0].payload
                return (
                  <div className="bg-popover border border-border rounded-lg p-3 shadow-lg">
                    <p className="text-xs text-muted-foreground mb-2">{data.time}</p>
                    <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-xs">
                      <span className="text-muted-foreground">Open</span>
                      <span className="text-foreground font-mono">{data.open.toFixed(2)}</span>
                      <span className="text-muted-foreground">High</span>
                      <span className="text-green-500 font-mono">{data.high.toFixed(2)}</span>
                      <span className="text-muted-foreground">Low</span>
                      <span className="text-red-500 font-mono">{data.low.toFixed(2)}</span>
                      <span className="text-muted-foreground">Close</span>
                      <span className="text-foreground font-mono">{data.close.toFixed(2)}</span>
                    </div>
                  </div>
                )
              }
              return null
            }}
          />

          <ReferenceLine 
            y={currentPrice} 
            stroke="hsl(var(--primary))" 
            strokeDasharray="3 3" 
            strokeOpacity={0.5}
          />

          <Area
            type="monotone"
            dataKey="price"
            stroke="hsl(var(--primary))"
            strokeWidth={2}
            fill="url(#priceGradient)"
          />

          {/* Volume bars at bottom */}
          <Bar
            dataKey="volume"
            fill="hsl(var(--muted-foreground))"
            opacity={0.2}
            yAxisId="volume"
          />
          
          <YAxis 
            yAxisId="volume"
            orientation="right"
            domain={[0, "dataMax"]}
            hide
          />
        </ComposedChart>
      </ResponsiveContainer>

    </div>
  )
}
