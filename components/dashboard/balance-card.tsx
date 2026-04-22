"use client"

import { motion } from "framer-motion"
import { TrendingUp, TrendingDown, Eye, EyeOff } from "lucide-react"
import { useState } from "react"
import { Button } from "@/components/ui/button"

export function BalanceCard() {
  const [showBalance, setShowBalance] = useState(true)
  const balance = 124583.47
  const change = 12.5
  const isPositive = change > 0

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary/20 via-card to-amber-500/10 border border-border/50 p-6"
    >
      {/* Background effect */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      
      <div className="relative">
        <div className="flex items-center justify-between mb-4">
          <p className="text-sm text-muted-foreground font-medium">Total Balance</p>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setShowBalance(!showBalance)}
            className="h-8 w-8"
          >
            {showBalance ? (
              <Eye className="w-4 h-4 text-muted-foreground" />
            ) : (
              <EyeOff className="w-4 h-4 text-muted-foreground" />
            )}
          </Button>
        </div>

        <div className="flex items-end gap-4">
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground tracking-tight">
            {showBalance ? (
              <>
                <span className="text-2xl sm:text-3xl align-top">$</span>
                {balance.toLocaleString('en-US', { minimumFractionDigits: 2 })}
              </>
            ) : (
              "••••••••"
            )}
          </h2>
          <div className={`flex items-center gap-1 px-2 py-1 rounded-full text-sm font-medium ${
            isPositive ? 'bg-success/20 text-success' : 'bg-destructive/20 text-destructive'
          }`}>
            {isPositive ? (
              <TrendingUp className="w-3 h-3" />
            ) : (
              <TrendingDown className="w-3 h-3" />
            )}
            {isPositive ? '+' : ''}{change}%
          </div>
        </div>

        <p className="text-sm text-muted-foreground mt-2">
          {isPositive ? '+' : '-'}$14,892.50 this month
        </p>

        <div className="flex gap-3 mt-6">
          <Button className="bg-primary text-primary-foreground hover:bg-primary/90 flex-1">
            Deposit
          </Button>
          <Button variant="outline" className="flex-1 border-border/50">
            Withdraw
          </Button>
        </div>
      </div>
    </motion.div>
  )
}
