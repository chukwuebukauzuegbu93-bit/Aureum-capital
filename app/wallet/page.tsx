"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { 
  Copy, 
  Check, 
  ArrowDownLeft, 
  ArrowUpRight, 
  QrCode,
  ExternalLink,
  Search,
  Filter
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"

const wallets = [
  {
    name: "Bitcoin",
    symbol: "BTC",
    balance: 2.4532,
    value: 98124.50,
    address: "bc1qxy2kgdygjrsqtzq2n0yrf2493p83kkfjhx0wlh",
    color: "#F7931A",
  },
  {
    name: "Ethereum",
    symbol: "ETH",
    balance: 12.8,
    value: 23458.90,
    address: "0x742d35Cc6634C0532925a3b844Bc454e4438f44e",
    color: "#627EEA",
  },
  {
    name: "Tether",
    symbol: "USDT",
    balance: 5000,
    value: 5000,
    address: "0x742d35Cc6634C0532925a3b844Bc454e4438f44e",
    color: "#26A17B",
  },
  {
    name: "Solana",
    symbol: "SOL",
    balance: 45.2,
    value: 6842.50,
    address: "7cVfgArCheMR6Cs4t6vz5rfnqd56vZq4ndaBrY5xkxXy",
    color: "#9945FF",
  },
]

const transactions = [
  {
    id: 1,
    type: "deposit",
    asset: "BTC",
    amount: 0.5,
    value: 19625.00,
    date: "Apr 20, 2026",
    time: "2:30 PM",
    status: "completed",
    txHash: "0x1234...5678",
  },
  {
    id: 2,
    type: "withdraw",
    asset: "USDT",
    amount: 2500,
    value: 2500.00,
    date: "Apr 20, 2026",
    time: "11:15 AM",
    status: "completed",
    txHash: "0x2345...6789",
  },
  {
    id: 3,
    type: "deposit",
    asset: "ETH",
    amount: 2.5,
    value: 4581.25,
    date: "Apr 19, 2026",
    time: "10:00 AM",
    status: "completed",
    txHash: "0x3456...7890",
  },
  {
    id: 4,
    type: "withdraw",
    asset: "BTC",
    amount: 0.1,
    value: 3925.00,
    date: "Apr 18, 2026",
    time: "4:45 PM",
    status: "pending",
    txHash: "0x4567...8901",
  },
  {
    id: 5,
    type: "deposit",
    asset: "SOL",
    amount: 20,
    value: 3028.00,
    date: "Apr 17, 2026",
    time: "9:30 AM",
    status: "completed",
    txHash: "0x5678...9012",
  },
]

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    await navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <button
      onClick={handleCopy}
      className="p-2 rounded-lg hover:bg-secondary transition-colors"
    >
      {copied ? (
        <Check className="w-4 h-4 text-success" />
      ) : (
        <Copy className="w-4 h-4 text-muted-foreground" />
      )}
    </button>
  )
}

export default function WalletPage() {
  const [selectedWallet, setSelectedWallet] = useState(wallets[0])

  return (
    <main className="min-h-screen">
      <Navbar />
      
      <div className="pt-24 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-2xl sm:text-3xl font-bold text-foreground">Wallet</h1>
            <p className="text-muted-foreground mt-1">Manage your crypto assets and transactions</p>
          </div>

          <Tabs defaultValue="assets" className="space-y-8">
            <TabsList className="bg-secondary/50 p-1">
              <TabsTrigger value="assets">Assets</TabsTrigger>
              <TabsTrigger value="deposit">Deposit</TabsTrigger>
              <TabsTrigger value="withdraw">Withdraw</TabsTrigger>
              <TabsTrigger value="history">History</TabsTrigger>
            </TabsList>

            {/* Assets Tab */}
            <TabsContent value="assets" className="space-y-6">
              <div className="grid lg:grid-cols-2 gap-6">
                {/* Wallets List */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="rounded-2xl glass p-6"
                >
                  <h3 className="text-lg font-semibold text-foreground mb-4">Your Wallets</h3>
                  <div className="space-y-3">
                    {wallets.map((wallet) => (
                      <button
                        key={wallet.symbol}
                        onClick={() => setSelectedWallet(wallet)}
                        className={`w-full flex items-center justify-between p-4 rounded-xl transition-all ${
                          selectedWallet.symbol === wallet.symbol
                            ? "bg-primary/10 border border-primary/50"
                            : "hover:bg-secondary/50"
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <div
                            className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm"
                            style={{ backgroundColor: wallet.color }}
                          >
                            {wallet.symbol.slice(0, 2)}
                          </div>
                          <div className="text-left">
                            <p className="font-medium text-foreground">{wallet.name}</p>
                            <p className="text-sm text-muted-foreground">
                              {wallet.balance} {wallet.symbol}
                            </p>
                          </div>
                        </div>
                        <p className="font-medium text-foreground">
                          ${wallet.value.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                        </p>
                      </button>
                    ))}
                  </div>
                </motion.div>

                {/* Selected Wallet Details */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  className="rounded-2xl glass p-6"
                >
                  <div className="flex items-center gap-3 mb-6">
                    <div
                      className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold"
                      style={{ backgroundColor: selectedWallet.color }}
                    >
                      {selectedWallet.symbol.slice(0, 2)}
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-foreground">{selectedWallet.name} Wallet</h3>
                      <p className="text-sm text-muted-foreground">{selectedWallet.symbol}</p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Balance</p>
                      <p className="text-2xl font-bold text-foreground">
                        {selectedWallet.balance} {selectedWallet.symbol}
                      </p>
                      <p className="text-muted-foreground">
                        ≈ ${selectedWallet.value.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                      </p>
                    </div>

                    <div>
                      <p className="text-sm text-muted-foreground mb-2">Wallet Address</p>
                      <div className="flex items-center gap-2 p-3 rounded-lg bg-secondary/50 font-mono text-sm">
                        <span className="flex-1 truncate text-foreground">{selectedWallet.address}</span>
                        <CopyButton text={selectedWallet.address} />
                        <button className="p-2 rounded-lg hover:bg-secondary transition-colors">
                          <QrCode className="w-4 h-4 text-muted-foreground" />
                        </button>
                      </div>
                    </div>

                    <div className="flex gap-3 pt-4">
                      <Button className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90">
                        <ArrowDownLeft className="w-4 h-4 mr-2" />
                        Deposit
                      </Button>
                      <Button variant="outline" className="flex-1 border-border/50">
                        <ArrowUpRight className="w-4 h-4 mr-2" />
                        Withdraw
                      </Button>
                    </div>
                  </div>
                </motion.div>
              </div>
            </TabsContent>

            {/* Deposit Tab */}
            <TabsContent value="deposit">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="max-w-xl mx-auto rounded-2xl glass p-8"
              >
                <h3 className="text-xl font-semibold text-foreground mb-6">Deposit Funds</h3>
                
                <div className="space-y-6">
                  <div>
                    <label className="text-sm text-muted-foreground mb-2 block">Select Asset</label>
                    <select className="w-full p-3 rounded-lg bg-input border border-border/50 text-foreground">
                      {wallets.map((w) => (
                        <option key={w.symbol} value={w.symbol}>{w.name} ({w.symbol})</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="text-sm text-muted-foreground mb-2 block">Deposit Address</label>
                    <div className="flex items-center gap-2 p-3 rounded-lg bg-secondary/50 font-mono text-sm">
                      <span className="flex-1 truncate text-foreground">{selectedWallet.address}</span>
                      <CopyButton text={selectedWallet.address} />
                    </div>
                  </div>

                  <div className="flex justify-center p-8 rounded-xl bg-secondary/30 border border-dashed border-border">
                    <div className="w-48 h-48 bg-foreground rounded-xl flex items-center justify-center">
                      <QrCode className="w-24 h-24 text-background" />
                    </div>
                  </div>

                  <div className="p-4 rounded-lg bg-warning/10 border border-warning/30">
                    <p className="text-sm text-warning">
                      Only send {selectedWallet.symbol} to this address. Sending any other asset may result in permanent loss.
                    </p>
                  </div>
                </div>
              </motion.div>
            </TabsContent>

            {/* Withdraw Tab */}
            <TabsContent value="withdraw">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="max-w-xl mx-auto rounded-2xl glass p-8"
              >
                <h3 className="text-xl font-semibold text-foreground mb-6">Withdraw Funds</h3>
                
                <div className="space-y-6">
                  <div>
                    <label className="text-sm text-muted-foreground mb-2 block">Select Asset</label>
                    <select className="w-full p-3 rounded-lg bg-input border border-border/50 text-foreground">
                      {wallets.map((w) => (
                        <option key={w.symbol} value={w.symbol}>{w.name} ({w.symbol}) - {w.balance} available</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="text-sm text-muted-foreground mb-2 block">Recipient Address</label>
                    <Input 
                      placeholder="Enter wallet address"
                      className="bg-input border-border/50"
                    />
                  </div>

                  <div>
                    <label className="text-sm text-muted-foreground mb-2 block">Amount</label>
                    <div className="relative">
                      <Input 
                        type="number"
                        placeholder="0.00"
                        className="bg-input border-border/50 pr-20"
                      />
                      <button className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-primary font-medium">
                        MAX
                      </button>
                    </div>
                    <p className="text-sm text-muted-foreground mt-1">
                      Available: {selectedWallet.balance} {selectedWallet.symbol}
                    </p>
                  </div>

                  <div className="p-4 rounded-lg bg-secondary/50 space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Network Fee</span>
                      <span className="text-foreground">0.0001 {selectedWallet.symbol}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">You will receive</span>
                      <span className="text-foreground font-medium">0.00 {selectedWallet.symbol}</span>
                    </div>
                  </div>

                  <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
                    Withdraw
                  </Button>
                </div>
              </motion.div>
            </TabsContent>

            {/* History Tab */}
            <TabsContent value="history">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="rounded-2xl glass p-6"
              >
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
                  <h3 className="text-lg font-semibold text-foreground">Transaction History</h3>
                  <div className="flex items-center gap-3">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <Input 
                        placeholder="Search transactions..."
                        className="pl-10 bg-input border-border/50 w-64"
                      />
                    </div>
                    <Button variant="outline" size="icon" className="border-border/50">
                      <Filter className="w-4 h-4" />
                    </Button>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-border/50">
                        <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Type</th>
                        <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Asset</th>
                        <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Amount</th>
                        <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Value</th>
                        <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Date</th>
                        <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Status</th>
                        <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Tx Hash</th>
                      </tr>
                    </thead>
                    <tbody>
                      {transactions.map((tx) => (
                        <tr key={tx.id} className="border-b border-border/30 hover:bg-secondary/30 transition-colors">
                          <td className="py-4 px-4">
                            <div className={`inline-flex items-center gap-2 px-2 py-1 rounded-full text-sm ${
                              tx.type === 'deposit' 
                                ? 'bg-success/20 text-success' 
                                : 'bg-destructive/20 text-destructive'
                            }`}>
                              {tx.type === 'deposit' ? (
                                <ArrowDownLeft className="w-3 h-3" />
                              ) : (
                                <ArrowUpRight className="w-3 h-3" />
                              )}
                              <span className="capitalize">{tx.type}</span>
                            </div>
                          </td>
                          <td className="py-4 px-4 font-medium text-foreground">{tx.asset}</td>
                          <td className="py-4 px-4 text-foreground">{tx.amount}</td>
                          <td className="py-4 px-4 text-foreground">
                            ${tx.value.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                          </td>
                          <td className="py-4 px-4 text-muted-foreground">
                            <div>{tx.date}</div>
                            <div className="text-sm">{tx.time}</div>
                          </td>
                          <td className="py-4 px-4">
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                              tx.status === 'completed' 
                                ? 'bg-success/20 text-success' 
                                : 'bg-warning/20 text-warning'
                            }`}>
                              {tx.status}
                            </span>
                          </td>
                          <td className="py-4 px-4">
                            <button className="flex items-center gap-1 text-primary hover:underline text-sm">
                              {tx.txHash}
                              <ExternalLink className="w-3 h-3" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </motion.div>
            </TabsContent>
          </Tabs>
        </div>
      </div>

      <Footer />
    </main>
  )
}
