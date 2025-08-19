import { Card } from "@/components/ui/card"
import { TrendingUp, DollarSign, Building2, Users } from "lucide-react"

const stats = [
  {
    label: "Total Deal Volume",
    value: "$2.5B",
    change: "+12%",
    trend: "up",
    icon: DollarSign,
    description: "Last 12 months",
  },
  {
    label: "Active Deals",
    value: "847",
    change: "+8%",
    trend: "up",
    icon: Building2,
    description: "Closed this year",
  },
  {
    label: "Verified Brokers",
    value: "234",
    change: "+15%",
    trend: "up",
    icon: Users,
    description: "In our network",
  },
  {
    label: "Average Cap Rate",
    value: "5.8%",
    change: "-0.2%",
    trend: "down",
    icon: TrendingUp,
    description: "Multifamily sector",
  },
]

export function MarketStats() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat, index) => {
        const Icon = stat.icon
        return (
          <Card key={index} className="p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-start justify-between">
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground">{stat.label}</p>
                <p className="text-3xl font-bold font-mono text-luxury-navy">
                  {stat.value}
                </p>
                <div className="flex items-center space-x-2">
                  <span
                    className={`text-sm font-medium ${
                      stat.trend === "up" ? "text-success" : "text-destructive"
                    }`}
                  >
                    {stat.change}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    {stat.description}
                  </span>
                </div>
              </div>
              <div className="rounded-full bg-luxury-gold/10 p-3">
                <Icon className="h-5 w-5 text-luxury-gold" />
              </div>
            </div>
          </Card>
        )
      })}
    </div>
  )
}