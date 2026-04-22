"use client"

import { motion } from "framer-motion"
import { TrendingUp, TrendingDown } from "lucide-react"

const portfolio = [
  {
    name: "Bitcoin",
    symbol: "BTC",
    amount: 2.4532,
    value: 98124.50,
    change: 4.2,
    color: "#F7931A",
  },
  {
    name: "Ethereum",
    symbol: "ETH",
    amount: 12.8,
    value: 23458.90,
    change: -1.8,
    color: "#627EEA",
  },
  {
    name: "Tether",
    symbol: "USDT",
    amount: 5000,
    value: 5000,
    change: 0.01,
    color: "#26A17B",
  },
  {
    name: "Solana",
    symbol: "SOL",
    amount: 45.2,
    value: 6842.50,
    change: 8.5,
    color: "#9945FF",
  },
]

export function PortfolioList() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 }}
      className="rounded-2xl glass p-6"
    >
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-foreground">Portfolio</h3>
        <button className="text-sm text-primary hover:underline">View All</button>
      </div>

      <div className="space-y-4">
        {portfolio.map((asset, index) => (
          <motion.div
            key={asset.symbol}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 + index * 0.05 }}
            className="flex items-center justify-between p-3 rounded-xl hover:bg-secondary/50 transition-colors"
          >
            <div className="flex items-center gap-3">
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm"
                style={{ backgroundColor: asset.color }}
              >
                {asset.symbol.slice(0, 2)}
              </div>
              <div>
                <p className="font-medium text-foreground">{asset.name}</p>
                <p className="text-sm text-muted-foreground">
                  {asset.amount} {asset.symbol}
                </p>
              </div>
            </div>
            <div className="text-right">
              <p className="font-medium text-foreground">
                ${asset.value.toLocaleString('en-US', { minimumFractionDigits: 2 })}
              </p>
              <p className={`text-sm flex items-center justify-end gap-1 ${
                asset.change > 0 ? 'text-success' : asset.change < 0 ? 'text-destructive' : 'text-muted-foreground'
              }`}>
                {asset.change > 0 ? (
                  <TrendingUp className="w-3 h-3" />
                ) : asset.change < 0 ? (
                  <TrendingDown className="w-3 h-3" />
                ) : null}
                {asset.change > 0 ? '+' : ''}{asset.change}%
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}
