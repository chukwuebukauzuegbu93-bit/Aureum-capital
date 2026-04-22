"use client"

import { motion } from "framer-motion"
import { Check, Sparkles, Shield, Zap, Crown } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"

const plans = [
  {
    name: "Starter",
    description: "Perfect for beginners starting their investment journey",
    minInvestment: 100,
    roi: "8-12%",
    duration: "30 days",
    icon: Zap,
    features: [
      "AI-assisted trading",
      "Basic portfolio analytics",
      "Email support",
      "Weekly reports",
      "Access to 50+ cryptocurrencies",
    ],
    popular: false,
    color: "from-blue-500/20 to-cyan-500/20",
    borderColor: "border-blue-500/30",
  },
  {
    name: "Premium",
    description: "Advanced features for serious investors",
    minInvestment: 1000,
    roi: "15-25%",
    duration: "60 days",
    icon: Sparkles,
    features: [
      "Advanced AI trading algorithms",
      "Full portfolio analytics",
      "Priority 24/7 support",
      "Daily reports & insights",
      "Access to 200+ cryptocurrencies",
      "Tax reporting tools",
      "Custom alerts",
    ],
    popular: true,
    color: "from-primary/20 to-amber-500/20",
    borderColor: "border-primary/50",
  },
  {
    name: "VIP Elite",
    description: "Exclusive access for high-net-worth individuals",
    minInvestment: 10000,
    roi: "25-40%",
    duration: "90 days",
    icon: Crown,
    features: [
      "Institutional-grade AI trading",
      "Personal account manager",
      "White-glove 24/7 support",
      "Real-time reports & alerts",
      "Access to all assets & DeFi",
      "Advanced tax optimization",
      "Private investment opportunities",
      "Exclusive VIP events",
    ],
    popular: false,
    color: "from-amber-500/20 to-orange-500/20",
    borderColor: "border-amber-500/30",
  },
]

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
}

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
}

export default function InvestPage() {
  return (
    <main className="min-h-screen">
      <Navbar />
      
      <div className="pt-24 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-primary text-sm font-semibold uppercase tracking-wider"
            >
              Investment Plans
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground text-balance"
            >
              Choose your path to
              <br />
              <span className="text-gradient">financial freedom</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="mt-6 text-lg text-muted-foreground max-w-2xl mx-auto"
            >
              Select a plan that fits your goals. All plans include our core AI trading technology and bank-grade security.
            </motion.p>
          </div>

          {/* Plans Grid */}
          <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            className="grid md:grid-cols-3 gap-6 lg:gap-8"
          >
            {plans.map((plan) => (
              <motion.div
                key={plan.name}
                variants={item}
                className={`relative rounded-2xl bg-gradient-to-b ${plan.color} border ${plan.borderColor} p-6 lg:p-8 flex flex-col ${
                  plan.popular ? "ring-2 ring-primary" : ""
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-primary text-primary-foreground text-sm font-semibold rounded-full">
                    Most Popular
                  </div>
                )}

                <div className="flex items-center gap-3 mb-4">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                    plan.popular ? 'bg-primary/20' : 'bg-secondary'
                  }`}>
                    <plan.icon className={`w-6 h-6 ${plan.popular ? 'text-primary' : 'text-foreground'}`} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-foreground">{plan.name}</h3>
                    <p className="text-sm text-muted-foreground">{plan.description}</p>
                  </div>
                </div>

                <div className="my-6">
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl font-bold text-foreground">
                      ${plan.minInvestment.toLocaleString()}
                    </span>
                    <span className="text-muted-foreground">minimum</span>
                  </div>
                  <div className="flex items-center gap-4 mt-3">
                    <div className="flex items-center gap-1">
                      <span className="text-success font-semibold">{plan.roi}</span>
                      <span className="text-sm text-muted-foreground">ROI</span>
                    </div>
                    <div className="w-px h-4 bg-border" />
                    <div className="flex items-center gap-1">
                      <span className="text-foreground font-semibold">{plan.duration}</span>
                      <span className="text-sm text-muted-foreground">term</span>
                    </div>
                  </div>
                </div>

                <div className="flex-1">
                  <ul className="space-y-3">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3">
                        <div className="w-5 h-5 rounded-full bg-success/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                          <Check className="w-3 h-3 text-success" />
                        </div>
                        <span className="text-sm text-muted-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Button
                  className={`w-full mt-8 ${
                    plan.popular
                      ? "bg-primary text-primary-foreground hover:bg-primary/90 glow"
                      : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                  }`}
                >
                  Start Investing
                </Button>
              </motion.div>
            ))}
          </motion.div>

          {/* Trust badges */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="mt-16 text-center"
          >
            <div className="flex flex-wrap items-center justify-center gap-8">
              <div className="flex items-center gap-2 text-muted-foreground">
                <Shield className="w-5 h-5 text-success" />
                <span className="text-sm">256-bit SSL Encryption</span>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <Shield className="w-5 h-5 text-success" />
                <span className="text-sm">FDIC Insured</span>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <Shield className="w-5 h-5 text-success" />
                <span className="text-sm">SOC 2 Certified</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <Footer />
    </main>
  )
}
