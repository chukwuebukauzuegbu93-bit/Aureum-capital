"use client"

import { motion } from "framer-motion"
import { Brain, Shield, Zap, TrendingUp, Lock, Globe } from "lucide-react"

const features = [
  {
    icon: Brain,
    title: "AI-Powered Trading",
    description: "Advanced algorithms analyze market trends 24/7, executing optimal trades while you sleep.",
  },
  {
    icon: Shield,
    title: "Bank-Grade Security",
    description: "Multi-layer encryption, cold storage, and insurance protection for complete peace of mind.",
  },
  {
    icon: Zap,
    title: "Instant Transactions",
    description: "Lightning-fast deposits and withdrawals with minimal fees across 200+ cryptocurrencies.",
  },
  {
    icon: TrendingUp,
    title: "Smart Portfolio",
    description: "Automated rebalancing and diversification strategies tailored to your risk profile.",
  },
  {
    icon: Lock,
    title: "Non-Custodial Options",
    description: "Maintain full control of your assets with our self-custody wallet integration.",
  },
  {
    icon: Globe,
    title: "Global Access",
    description: "Trade from anywhere in the world with 24/7 support in multiple languages.",
  },
]

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
}

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
}

export function FeaturesSection() {
  return (
    <section className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-primary text-sm font-semibold uppercase tracking-wider"
          >
            Why Choose Us
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-4 text-3xl sm:text-4xl font-bold text-foreground text-balance"
          >
            Everything you need to succeed
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto"
          >
            Our platform combines cutting-edge technology with institutional-grade infrastructure
          </motion.p>
        </div>

        {/* Features grid */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {features.map((feature) => (
            <motion.div
              key={feature.title}
              variants={item}
              className="group p-6 rounded-2xl glass hover:border-primary/50 transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <feature.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">{feature.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
