"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { 
  ChevronDown, 
  Star, 
  TrendingUp, 
  TrendingDown,
  BarChart3,
  CandlestickChart,
  ArrowUpDown,
  Info,
  Minus,
  Plus
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { cn } from "@/lib/utils"
import { TradingChart } from "@/components/market/trading-chart"
import { OrderBook } from "@/components/market/order-book"
import { CoinSelector } from "@/components/market/coin-selector"

const tradingPairs = [
  { symbol: "BTC", name: "Bitcoin", pair: "USDT", price: 67234.50, change: 2.34, volume: "2.1B" },
  { symbol: "ETH", name: "Ethereum", pair: "USDT", price: 3456.78, change: -1.23, volume: "890M" },
  { symbol: "SOL", name: "Solana", pair: "USDT", price: 178.45, change: 5.67, volume: "456M" },
  { symbol: "BNB", name: "Binance Coin", pair: "USDT", price: 598.32, change: 0.89, volume: "234M" },
  { symbol: "XRP", name: "Ripple", pair: "USDT", price: 0.5234, change: -0.45, volume: "178M" },
  { symbol: "ADA", name: "Cardano", pair: "USDT", price: 0.4567, change: 3.21, volume: "123M" },
  { symbol: "DOGE", name: "Dogecoin", pair: "USDT", price: 0.1234, change: 8.90, volume: "567M" },
  { symbol: "DOT", name: "Polkadot", pair: "USDT", price: 7.89, change: -2.10, volume: "89M" },
]

export default function MarketPage() {
  const [selectedPair, setSelectedPair] = useState(tradingPairs[0])
  const [orderType, setOrderType] = useState<"limit" | "market">("limit")
  const [tradeType, setTradeType] = useState<"long" | "short">("long")
  const [amount, setAmount] = useState("")
  const [price, setPrice] = useState(selectedPair.price.toString())
  const [leverage, setLeverage] = useState(10)
  const [showCoinSelector, setShowCoinSelector] = useState(false)

  const handleSelectPair = (pair: typeof tradingPairs[0]) => {
    setSelectedPair(pair)
    setPrice(pair.price.toString())
    setShowCoinSelector(false)
  }

  const leverageOptions = [1, 5, 10, 20, 50, 100]

  return (
    <div className="min-h-screen bg-background overflow-x-hidden w-full max-w-full">
      {/* Top Bar */}
      <div className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-40 w-full">
        <div className="flex items-center justify-between px-2 sm:px-4 py-2 sm:py-3 w-full overflow-x-hidden">
          <div className="flex items-center gap-2 sm:gap-4 flex-shrink-0">
            {/* Pair Selector */}
            <button 
              onClick={() => setShowCoinSelector(!showCoinSelector)}
              className="flex items-center gap-1 sm:gap-2 px-2 sm:px-3 py-1.5 sm:py-2 rounded-lg hover:bg-muted/50 transition-colors"
            >
              <div className="w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center flex-shrink-0">
                <span className="text-white font-bold text-[10px] sm:text-xs">{selectedPair.symbol.slice(0, 2)}</span>
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-1">
                  <span className="font-semibold text-foreground text-sm sm:text-base">{selectedPair.symbol}-PERP</span>
                  <span className="text-[10px] sm:text-xs px-1 sm:px-1.5 py-0.5 rounded bg-primary/20 text-primary hidden sm:inline">100x</span>
                </div>
              </div>
              <ChevronDown className="w-3 h-3 sm:w-4 sm:h-4 text-muted-foreground flex-shrink-0" />
            </button>

            {/* Price Info */}
            <div className="hidden sm:flex items-center gap-6">
              <div>
                <p className={cn(
                  "text-2xl font-bold",
                  selectedPair.change >= 0 ? "text-green-500" : "text-red-500"
                )}>
                  {selectedPair.price.toLocaleString("en-US", { minimumFractionDigits: 2 })}
                </p>
                <p className="text-xs text-muted-foreground">
                  Mark Price: {(selectedPair.price * 1.001).toLocaleString("en-US", { minimumFractionDigits: 2 })}
                </p>
              </div>

              <div className="flex items-center gap-1">
                {selectedPair.change >= 0 ? (
                  <TrendingUp className="w-4 h-4 text-green-500" />
                ) : (
                  <TrendingDown className="w-4 h-4 text-red-500" />
                )}
                <span className={cn(
                  "font-medium",
                  selectedPair.change >= 0 ? "text-green-500" : "text-red-500"
                )}>
                  {selectedPair.change >= 0 ? "+" : ""}{selectedPair.change}%
                </span>
              </div>

              <div className="text-sm">
                <p className="text-muted-foreground">24h High</p>
                <p className="font-medium text-foreground">{(selectedPair.price * 1.05).toLocaleString()}</p>
              </div>

              <div className="text-sm">
                <p className="text-muted-foreground">24h Low</p>
                <p className="font-medium text-foreground">{(selectedPair.price * 0.95).toLocaleString()}</p>
              </div>

              <div className="text-sm">
                <p className="text-muted-foreground">24h Vol</p>
                <p className="font-medium text-foreground">{selectedPair.volume}</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" className="text-muted-foreground">
              <Star className="w-5 h-5" />
            </Button>
            <Button variant="ghost" size="icon" className="text-muted-foreground">
              <Info className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>

      {/* Coin Selector Dropdown */}
      <AnimatePresence>
        {showCoinSelector && (
          <CoinSelector 
            pairs={tradingPairs} 
            selectedPair={selectedPair}
            onSelect={handleSelectPair}
            onClose={() => setShowCoinSelector(false)}
          />
        )}
      </AnimatePresence>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-1 p-1 w-full max-w-full overflow-x-hidden">
        {/* Chart Section */}
        <div className="lg:col-span-8 xl:col-span-9 min-w-0 w-full">
          <div className="bg-card rounded-lg border border-border overflow-hidden w-full">
            {/* Chart Tabs */}
            <div className="flex items-center justify-between border-b border-border px-4 py-2">
              <div className="flex items-center gap-4">
                <button className="flex items-center gap-1 text-sm font-medium text-foreground">
                  <CandlestickChart className="w-4 h-4" />
                  Charts
                </button>
                <button className="flex items-center gap-1 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
                  <BarChart3 className="w-4 h-4" />
                  Depth
                </button>
              </div>
              <div className="flex items-center gap-2">
                {["1m", "5m", "15m", "1H", "4H", "1D"].map((tf) => (
                  <button 
                    key={tf}
                    className={cn(
                      "px-2 py-1 text-xs rounded transition-colors",
                      tf === "1H" 
                        ? "bg-primary/20 text-primary" 
                        : "text-muted-foreground hover:text-foreground"
                    )}
                  >
                    {tf}
                  </button>
                ))}
              </div>
            </div>

            {/* Chart */}
            <TradingChart symbol={selectedPair.symbol} currentPrice={selectedPair.price} />
          </div>

          {/* Order Book & Trades - Mobile */}
          <div className="lg:hidden mt-1">
            <OrderBook currentPrice={selectedPair.price} />
          </div>
        </div>

        {/* Right Sidebar - Order Book & Trading */}
        <div className="lg:col-span-4 xl:col-span-3 space-y-1 min-w-0 w-full">
          {/* Order Book - Desktop */}
          <div className="hidden lg:block">
            <OrderBook currentPrice={selectedPair.price} />
          </div>

          {/* Trading Panel */}
          <div className="bg-card rounded-lg border border-border p-2 sm:p-4 w-full">
            {/* Order Type Tabs */}
            <Tabs defaultValue="limit" className="w-full">
              <TabsList className="w-full bg-muted/50 p-1">
                <TabsTrigger 
                  value="limit" 
                  onClick={() => setOrderType("limit")}
                  className="flex-1 data-[state=active]:bg-background text-xs sm:text-sm"
                >
                  Limit
                </TabsTrigger>
                <TabsTrigger 
                  value="market" 
                  onClick={() => setOrderType("market")}
                  className="flex-1 data-[state=active]:bg-background text-xs sm:text-sm"
                >
                  Market
                </TabsTrigger>
                <TabsTrigger 
                  value="conditional" 
                  className="flex-1 data-[state=active]:bg-background text-xs sm:text-sm"
                >
                  Cond.
                </TabsTrigger>
              </TabsList>

              <TabsContent value="limit" className="mt-3 sm:mt-4 space-y-3 sm:space-y-4">
                {/* Leverage */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs sm:text-sm text-muted-foreground">Leverage</span>
                    <span className="text-xs sm:text-sm font-medium text-primary">{leverage}x</span>
                  </div>
                  <div className="flex items-center gap-1 sm:gap-2">
                    <Button 
                      variant="outline" 
                      size="icon" 
                      className="h-7 w-7 sm:h-8 sm:w-8 flex-shrink-0"
                      onClick={() => setLeverage(Math.max(1, leverage - 1))}
                    >
                      <Minus className="w-3 h-3 sm:w-4 sm:h-4" />
                    </Button>
                    <div className="flex-1 flex gap-0.5 sm:gap-1 overflow-hidden">
                      {leverageOptions.map((lev) => (
                        <button
                          key={lev}
                          onClick={() => setLeverage(lev)}
                          className={cn(
                            "flex-1 py-1 sm:py-1.5 text-[10px] sm:text-xs rounded transition-colors min-w-0",
                            leverage === lev 
                              ? "bg-primary text-primary-foreground" 
                              : "bg-muted/50 text-muted-foreground hover:bg-muted"
                          )}
                        >
                          {lev}x
                        </button>
                      ))}
                    </div>
                    <Button 
                      variant="outline" 
                      size="icon" 
                      className="h-7 w-7 sm:h-8 sm:w-8 flex-shrink-0"
                      onClick={() => setLeverage(Math.min(100, leverage + 1))}
                    >
                      <Plus className="w-3 h-3 sm:w-4 sm:h-4" />
                    </Button>
                  </div>
                </div>

                {/* Price */}
                <div>
                  <label className="text-xs sm:text-sm text-muted-foreground mb-1.5 sm:mb-2 block">Price (USDT)</label>
                  <Input 
                    type="number"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    className="bg-muted/50 border-muted h-9 sm:h-10 text-sm"
                  />
                </div>

                {/* Amount */}
                <div>
                  <div className="flex items-center justify-between mb-1.5 sm:mb-2">
                    <span className="text-xs sm:text-sm text-muted-foreground">Amount ({selectedPair.symbol})</span>
                    <span className="text-[10px] sm:text-xs text-muted-foreground">Avbl: 10,000 USDT</span>
                  </div>
                  <Input 
                    type="number"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder="0.00"
                    className="bg-muted/50 border-muted h-9 sm:h-10 text-sm"
                  />
                </div>

                {/* Percentage Buttons */}
                <div className="flex gap-1 sm:gap-2">
                  {["25%", "50%", "75%", "100%"].map((pct) => (
                    <button
                      key={pct}
                      className="flex-1 py-1 sm:py-1.5 text-[10px] sm:text-xs rounded bg-muted/50 text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
                    >
                      {pct}
                    </button>
                  ))}
                </div>

                {/* Order Value */}
                <div className="flex items-center justify-between py-1.5 sm:py-2 border-t border-border">
                  <span className="text-xs sm:text-sm text-muted-foreground">Order Value</span>
                  <span className="text-xs sm:text-sm font-medium text-foreground">
                    {amount ? (parseFloat(amount) * parseFloat(price)).toLocaleString() : "0.00"} USDT
                  </span>
                </div>

                {/* Buy/Sell Buttons */}
                <div className="grid grid-cols-2 gap-2 sm:gap-3">
                  <Button 
                    onClick={() => setTradeType("long")}
                    className={cn(
                      "h-10 sm:h-12 font-semibold text-white text-sm",
                      tradeType === "long" 
                        ? "bg-green-600 hover:bg-green-700" 
                        : "bg-green-600/50 hover:bg-green-600"
                    )}
                  >
                    <TrendingUp className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" />
                    Long
                  </Button>
                  <Button 
                    onClick={() => setTradeType("short")}
                    className={cn(
                      "h-10 sm:h-12 font-semibold text-white text-sm",
                      tradeType === "short" 
                        ? "bg-red-600 hover:bg-red-700" 
                        : "bg-red-600/50 hover:bg-red-600"
                    )}
                  >
                    <TrendingDown className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" />
                    Short
                  </Button>
                </div>
              </TabsContent>

              <TabsContent value="market" className="mt-3 sm:mt-4 space-y-3 sm:space-y-4">
                {/* Leverage */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs sm:text-sm text-muted-foreground">Leverage</span>
                    <span className="text-xs sm:text-sm font-medium text-primary">{leverage}x</span>
                  </div>
                  <div className="flex items-center gap-1 sm:gap-2">
                    <Button 
                      variant="outline" 
                      size="icon" 
                      className="h-7 w-7 sm:h-8 sm:w-8 flex-shrink-0"
                      onClick={() => setLeverage(Math.max(1, leverage - 1))}
                    >
                      <Minus className="w-3 h-3 sm:w-4 sm:h-4" />
                    </Button>
                    <div className="flex-1 flex gap-0.5 sm:gap-1 overflow-hidden">
                      {leverageOptions.map((lev) => (
                        <button
                          key={lev}
                          onClick={() => setLeverage(lev)}
                          className={cn(
                            "flex-1 py-1 sm:py-1.5 text-[10px] sm:text-xs rounded transition-colors min-w-0",
                            leverage === lev 
                              ? "bg-primary text-primary-foreground" 
                              : "bg-muted/50 text-muted-foreground hover:bg-muted"
                          )}
                        >
                          {lev}x
                        </button>
                      ))}
                    </div>
                    <Button 
                      variant="outline" 
                      size="icon" 
                      className="h-7 w-7 sm:h-8 sm:w-8 flex-shrink-0"
                      onClick={() => setLeverage(Math.min(100, leverage + 1))}
                    >
                      <Plus className="w-3 h-3 sm:w-4 sm:h-4" />
                    </Button>
                  </div>
                </div>

                {/* Amount */}
                <div>
                  <div className="flex items-center justify-between mb-1.5 sm:mb-2">
                    <span className="text-xs sm:text-sm text-muted-foreground">Amount ({selectedPair.symbol})</span>
                    <span className="text-[10px] sm:text-xs text-muted-foreground">Avbl: 10,000 USDT</span>
                  </div>
                  <Input 
                    type="number"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder="0.00"
                    className="bg-muted/50 border-muted h-9 sm:h-10 text-sm"
                  />
                </div>

                {/* Percentage Buttons */}
                <div className="flex gap-1 sm:gap-2">
                  {["25%", "50%", "75%", "100%"].map((pct) => (
                    <button
                      key={pct}
                      className="flex-1 py-1 sm:py-1.5 text-[10px] sm:text-xs rounded bg-muted/50 text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
                    >
                      {pct}
                    </button>
                  ))}
                </div>

                {/* Buy/Sell Buttons */}
                <div className="grid grid-cols-2 gap-2 sm:gap-3">
                  <Button 
                    onClick={() => setTradeType("long")}
                    className="h-10 sm:h-12 font-semibold bg-green-600 hover:bg-green-700 text-white text-sm"
                  >
                    <TrendingUp className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" />
                    Long
                  </Button>
                  <Button 
                    onClick={() => setTradeType("short")}
                    className="h-10 sm:h-12 font-semibold bg-red-600 hover:bg-red-700 text-white text-sm"
                  >
                    <TrendingDown className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" />
                    Short
                  </Button>
                </div>
              </TabsContent>

              <TabsContent value="conditional" className="mt-3 sm:mt-4">
                <div className="text-center py-6 sm:py-8 text-muted-foreground">
                  <ArrowUpDown className="w-6 h-6 sm:w-8 sm:h-8 mx-auto mb-2 opacity-50" />
                  <p className="text-sm">Set conditional orders</p>
                  <p className="text-xs mt-1">Coming soon</p>
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>

      {/* Bottom Tabs - Positions, Orders, etc */}
      <div className="bg-card border-t border-border mt-1 w-full">
        <Tabs defaultValue="positions" className="w-full">
          <div className="border-b border-border overflow-x-auto">
            <TabsList className="bg-transparent h-auto p-0 px-2 sm:px-4 flex w-max min-w-full">
              <TabsTrigger 
                value="positions" 
                className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-2 sm:px-4 py-2 sm:py-3 text-xs sm:text-sm whitespace-nowrap"
              >
                Positions (0)
              </TabsTrigger>
              <TabsTrigger 
                value="orders" 
                className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-2 sm:px-4 py-2 sm:py-3 text-xs sm:text-sm whitespace-nowrap"
              >
                Open Orders (0)
              </TabsTrigger>
              <TabsTrigger 
                value="history" 
                className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-2 sm:px-4 py-2 sm:py-3 text-xs sm:text-sm whitespace-nowrap"
              >
                Order History
              </TabsTrigger>
              <TabsTrigger 
                value="trades" 
                className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-2 sm:px-4 py-2 sm:py-3 text-xs sm:text-sm whitespace-nowrap"
              >
                Trade History
              </TabsTrigger>
            </TabsList>
          </div>
          <TabsContent value="positions" className="p-4">
            <div className="text-center py-12 text-muted-foreground">
              <p>No open positions</p>
            </div>
          </TabsContent>
          <TabsContent value="orders" className="p-4">
            <div className="text-center py-12 text-muted-foreground">
              <p>No open orders</p>
            </div>
          </TabsContent>
          <TabsContent value="history" className="p-4">
            <div className="text-center py-12 text-muted-foreground">
              <p>No order history</p>
            </div>
          </TabsContent>
          <TabsContent value="trades" className="p-4">
            <div className="text-center py-12 text-muted-foreground">
              <p>No trade history</p>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
