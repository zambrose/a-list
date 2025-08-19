import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { HeroSearch } from "@/components/home/hero-search"
import { TopBrokersLeaderboard } from "@/components/home/top-brokers-leaderboard"
import { MarketStats } from "@/components/home/market-stats"

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      
      <main className="flex-1">
        {/* Hero Section with Search */}
        <section className="relative bg-gradient-to-b from-muted/30 to-background py-20 md:py-32">
          <div className="container">
            <div className="mx-auto max-w-3xl text-center">
              <h1 className="text-4xl font-display font-bold tracking-tight text-luxury-navy sm:text-5xl md:text-6xl">
                Find Top Commercial Real Estate Brokers
              </h1>
              <p className="mt-4 text-lg text-muted-foreground">
                Discover brokers by their track record. Enter your property address to see who&apos;s closing deals in your area.
              </p>
              <div className="mt-8">
                <HeroSearch />
              </div>
            </div>
          </div>
        </section>

        {/* Top Brokers Leaderboard */}
        <section className="py-16 md:py-24">
          <div className="container">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-display font-bold text-luxury-navy">
                Top Investment Sales Brokers
              </h2>
              <p className="mt-2 text-muted-foreground">
                Leading brokers ranked by deal volume and verified transactions
              </p>
            </div>
            <TopBrokersLeaderboard />
          </div>
        </section>

        {/* Market Stats */}
        <section className="py-16 md:py-24 bg-muted/30">
          <div className="container">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-display font-bold text-luxury-navy">
                Market Insights
              </h2>
              <p className="mt-2 text-muted-foreground">
                Real-time commercial real estate market data
              </p>
            </div>
            <MarketStats />
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}