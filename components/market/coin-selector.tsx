"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Search, Star, TrendingUp, TrendingDown, X } from "lucide-react"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"

interface TradingPair {
  symbol: string
  name: string
  pair: string
  price: number
  change: number
  volume: string
}

interface CoinSelectorProps {
  pairs: TradingPair[]
  selectedPair: TradingPair
  onSelect: (pair: TradingPair) => void
  onClose: () => void
}

export function CoinSelector({ pairs, selectedPair, onSelect, onClose }: CoinSelectorProps) {
  const [search, setSearch] = useState("")
  const [activeTab, setActiveTab] = useState<"all" | "favorites" | "spot" | "futures">("all")

  const filteredPairs = pairs.filter(pair => 
    pair.symbol.toLowerCase().includes(search.toLowerCase()) ||
    pair.name.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="absolute top-14 left-4 z-50 w-[400px] bg-card border border-border rounded-lg shadow-xl overflow-hidden"
    >
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-border">
        <h3 className="font-semibold text-foreground">Select Market</h3>
        <button 
          onClick={onClose}
          className="p-1 rounded hover:bg-muted/50 text-muted-foreground hover:text-foreground"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Search */}
      <div className="p-3 border-b border-border">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input 
            placeholder="Search markets..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9 bg-muted/50 border-muted"
          />
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-1 px-3 py-2 border-b border-border">
        {[
          { key: "all", label: "All" },
          { key: "favorites", label: "Favorites" },
          { key: "spot", label: "Spot" },
          { key: "futures", label: "Futures" },
        ].map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key as typeof activeTab)}
            className={cn(
              "px-3 py-1.5 text-xs rounded transition-colors",
              activeTab === tab.key 
                ? "bg-primary/20 text-primary" 
                : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Column Headers */}
      <div className="grid grid-cols-4 px-4 py-2 text-xs text-muted-foreground border-b border-border/50">
        <span>Market</span>
        <span className="text-right">Price</span>
        <span className="text-right">Change</span>
        <span className="text-right">Volume</span>
      </div>

      {/* Pairs List */}
      <div className="max-h-[300px] overflow-y-auto">
        {filteredPairs.map((pair) => (
          <button
            key={pair.symbol}
            onClick={() => onSelect(pair)}
            className={cn(
              "w-full grid grid-cols-4 items-center px-4 py-3 hover:bg-muted/30 transition-colors text-left",
              selectedPair.symbol === pair.symbol && "bg-muted/50"
            )}
          >
            <div className="flex items-center gap-2">
              <Star className="w-3 h-3 text-muted-foreground/50 hover:text-primary cursor-pointer" />
              <div className="w-6 h-6 rounded-full bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center">
                <span className="text-white font-bold text-[8px]">{pair.symbol.slice(0, 2)}</span>
              </div>
              <div>
                <p className="font-medium text-sm text-foreground">{pair.symbol}/{pair.pair}</p>
                <p className="text-xs text-muted-foreground">{pair.name}</p>
              </div>
            </div>
            <span className="text-right font-mono text-sm text-foreground">
              {pair.price < 1 
                ? pair.price.toFixed(4) 
                : pair.price.toLocaleString(undefined, { minimumFractionDigits: 2 })}
            </span>
            <div className="flex items-center justify-end gap-1">
              {pair.change >= 0 ? (
                <TrendingUp className="w-3 h-3 text-green-500" />
              ) : (
                <TrendingDown className="w-3 h-3 text-red-500" />
              )}
              <span className={cn(
                "text-sm font-medium",
                pair.change >= 0 ? "text-green-500" : "text-red-500"
              )}>
                {pair.change >= 0 ? "+" : ""}{pair.change}%
              </span>
            </div>
            <span className="text-right text-xs text-muted-foreground">{pair.volume}</span>
          </button>
        ))}
      </div>
    </motion.div>
  )
}
