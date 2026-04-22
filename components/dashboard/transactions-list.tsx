"use client"

import { motion } from "framer-motion"
import { ArrowUpRight, ArrowDownLeft, RefreshCw } from "lucide-react"

const transactions = [
  {
    id: 1,
    type: "deposit",
    asset: "BTC",
    amount: 0.5,
    value: 19625.00,
    date: "Today, 2:30 PM",
    status: "completed",
  },
  {
    id: 2,
    type: "withdraw",
    asset: "USDT",
    amount: 2500,
    value: 2500.00,
    date: "Today, 11:15 AM",
    status: "completed",
  },
  {
    id: 3,
    type: "swap",
    asset: "ETH → SOL",
    amount: 1,
    value: 1832.50,
    date: "Yesterday, 4:45 PM",
    status: "completed",
  },
  {
    id: 4,
    type: "deposit",
    asset: "ETH",
    amount: 2.5,
    value: 4581.25,
    date: "Yesterday, 10:00 AM",
    status: "completed",
  },
  {
    id: 5,
    type: "withdraw",
    asset: "BTC",
    amount: 0.1,
    value: 3925.00,
    date: "Apr 18, 2026",
    status: "pending",
  },
]

const typeIcons = {
  deposit: ArrowDownLeft,
  withdraw: ArrowUpRight,
  swap: RefreshCw,
}

const typeColors = {
  deposit: "text-success bg-success/20",
  withdraw: "text-destructive bg-destructive/20",
  swap: "text-primary bg-primary/20",
}

export function TransactionsList() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
      className="rounded-2xl glass p-6"
    >
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-foreground">Recent Transactions</h3>
        <button className="text-sm text-primary hover:underline">View All</button>
      </div>

      <div className="space-y-3">
        {transactions.map((tx, index) => {
          const Icon = typeIcons[tx.type as keyof typeof typeIcons]
          const colorClass = typeColors[tx.type as keyof typeof typeColors]
          
          return (
            <motion.div
              key={tx.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.15 + index * 0.05 }}
              className="flex items-center justify-between p-3 rounded-xl hover:bg-secondary/50 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${colorClass}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-medium text-foreground capitalize">{tx.type}</p>
                  <p className="text-sm text-muted-foreground">{tx.asset}</p>
                </div>
              </div>
              <div className="text-right">
                <p className={`font-medium ${
                  tx.type === 'deposit' ? 'text-success' : tx.type === 'withdraw' ? 'text-destructive' : 'text-foreground'
                }`}>
                  {tx.type === 'deposit' ? '+' : tx.type === 'withdraw' ? '-' : ''}
                  ${tx.value.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                </p>
                <div className="flex items-center gap-2 justify-end">
                  <p className="text-sm text-muted-foreground">{tx.date}</p>
                  {tx.status === 'pending' && (
                    <span className="text-xs px-2 py-0.5 rounded-full bg-warning/20 text-warning">
                      Pending
                    </span>
                  )}
                </div>
              </div>
            </motion.div>
          )
        })}
      </div>
    </motion.div>
  )
}
