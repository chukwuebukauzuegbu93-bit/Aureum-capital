"use client"

import { useMemo } from "react"
import { cn } from "@/lib/utils"

interface OrderBookProps {
  currentPrice: number
}

function generateOrders(basePrice: number, count: number, type: "ask" | "bid") {
  const orders = []
  const priceStep = basePrice * 0.0001

  for (let i = 0; i < count; i++) {
    const offset = (i + 1) * priceStep * (Math.random() * 2 + 0.5)
    const price = type === "ask" 
      ? basePrice + offset 
      : basePrice - offset
    
    const size = Math.random() * 2 + 0.1
    const total = size * (Math.random() * 5 + 1)

    orders.push({
      price,
      size: size.toFixed(4),
      total: total.toFixed(4),
      percentage: Math.random() * 100,
    })
  }

  return type === "ask" ? orders.reverse() : orders
}

export function OrderBook({ currentPrice }: OrderBookProps) {
  const asks = useMemo(() => generateOrders(currentPrice, 10, "ask"), [currentPrice])
  const bids = useMemo(() => generateOrders(currentPrice, 10, "bid"), [currentPrice])

  return (
    <div className="bg-card rounded-lg border border-border overflow-hidden w-full">
      {/* Header */}
      <div className="flex items-center justify-between px-2 sm:px-4 py-2 border-b border-border">
        <span className="text-sm font-medium text-foreground">Order Book</span>
        <div className="flex items-center gap-2">
          <button className="p-1 rounded hover:bg-muted/50">
            <div className="flex flex-col gap-0.5">
              <div className="w-3 h-1 bg-red-500 rounded-sm" />
              <div className="w-3 h-1 bg-green-500 rounded-sm" />
            </div>
          </button>
          <button className="p-1 rounded hover:bg-muted/50">
            <div className="flex flex-col gap-0.5">
              <div className="w-3 h-1 bg-red-500 rounded-sm" />
              <div className="w-3 h-1 bg-red-500 rounded-sm" />
            </div>
          </button>
          <button className="p-1 rounded hover:bg-muted/50">
            <div className="flex flex-col gap-0.5">
              <div className="w-3 h-1 bg-green-500 rounded-sm" />
              <div className="w-3 h-1 bg-green-500 rounded-sm" />
            </div>
          </button>
        </div>
      </div>

      {/* Column Headers */}
      <div className="grid grid-cols-3 px-2 sm:px-4 py-2 text-[10px] sm:text-xs text-muted-foreground border-b border-border/50">
        <span>Price</span>
        <span className="text-right">Size</span>
        <span className="text-right">Total</span>
      </div>

      {/* Asks (Sell Orders) */}
      <div className="max-h-[120px] sm:max-h-[180px] overflow-y-auto">
        {asks.map((order, i) => (
          <div 
            key={`ask-${i}`}
            className="relative grid grid-cols-3 px-2 sm:px-4 py-1 text-[10px] sm:text-xs hover:bg-muted/30 cursor-pointer"
          >
            <div 
              className="absolute inset-y-0 right-0 bg-red-500/10"
              style={{ width: `${order.percentage}%` }}
            />
            <span className="text-red-500 font-mono relative z-10 truncate">
              {order.price.toLocaleString(undefined, { minimumFractionDigits: 2 })}
            </span>
            <span className="text-foreground text-right font-mono relative z-10 truncate">{order.size}</span>
            <span className="text-muted-foreground text-right font-mono relative z-10 truncate">{order.total}</span>
          </div>
        ))}
      </div>

      {/* Current Price */}
      <div className="px-2 sm:px-4 py-2 bg-muted/30 border-y border-border">
        <div className="flex items-center justify-between">
          <span className="text-sm sm:text-lg font-bold text-green-500">
            {currentPrice.toLocaleString(undefined, { minimumFractionDigits: 2 })}
          </span>
          <span className="text-[10px] sm:text-xs text-muted-foreground">
            ≈ ${currentPrice.toLocaleString(undefined, { minimumFractionDigits: 2 })}
          </span>
        </div>
      </div>

      {/* Bids (Buy Orders) */}
      <div className="max-h-[120px] sm:max-h-[180px] overflow-y-auto">
        {bids.map((order, i) => (
          <div 
            key={`bid-${i}`}
            className="relative grid grid-cols-3 px-2 sm:px-4 py-1 text-[10px] sm:text-xs hover:bg-muted/30 cursor-pointer"
          >
            <div 
              className="absolute inset-y-0 right-0 bg-green-500/10"
              style={{ width: `${order.percentage}%` }}
            />
            <span className="text-green-500 font-mono relative z-10 truncate">
              {order.price.toLocaleString(undefined, { minimumFractionDigits: 2 })}
            </span>
            <span className="text-foreground text-right font-mono relative z-10 truncate">{order.size}</span>
            <span className="text-muted-foreground text-right font-mono relative z-10 truncate">{order.total}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
