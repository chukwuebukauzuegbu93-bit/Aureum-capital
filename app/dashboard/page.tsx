import { BalanceCard } from "@/components/dashboard/balance-card"
import { PortfolioList } from "@/components/dashboard/portfolio-list"
import { TransactionsList } from "@/components/dashboard/transactions-list"
import { PortfolioChart } from "@/components/dashboard/portfolio-chart"

export default function DashboardPage() {
  return (
    <div className="p-4 lg:p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-foreground">Welcome back, John</h1>
        <p className="text-muted-foreground mt-1">Here&apos;s what&apos;s happening with your portfolio today.</p>
      </div>

      {/* Main grid */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Left column - Balance & Chart */}
        <div className="lg:col-span-2 space-y-6">
          <BalanceCard />
          <PortfolioChart />
        </div>

        {/* Right column - Portfolio */}
        <div className="space-y-6">
          <PortfolioList />
        </div>
      </div>

      {/* Bottom section - Transactions */}
      <div className="mt-6">
        <TransactionsList />
      </div>
    </div>
  )
}
