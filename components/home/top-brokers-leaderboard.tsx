"use client"

import { useState } from "react"
import Link from "next/link"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { TrendingUp, DollarSign, Building, CheckCircle } from "lucide-react"

// Mock data - will be replaced with Supabase query
const mockBrokers = [
  {
    id: "1",
    rank: 1,
    name: "Michael Chen",
    firm: "CBRE",
    headshotUrl: null,
    dealCount: 47,
    verifiedVolume: 285000000,
    avgDealSize: 6063829,
    isVerified: true,
    trend: "up",
  },
  {
    id: "2",
    rank: 2,
    name: "Sarah Williams",
    firm: "JLL",
    headshotUrl: null,
    dealCount: 42,
    verifiedVolume: 248000000,
    avgDealSize: 5904761,
    isVerified: true,
    trend: "up",
  },
  {
    id: "3",
    rank: 3,
    name: "Robert Johnson",
    firm: "Marcus & Millichap",
    headshotUrl: null,
    dealCount: 38,
    verifiedVolume: 195000000,
    avgDealSize: 5131578,
    isVerified: false,
    trend: "stable",
  },
  {
    id: "4",
    rank: 4,
    name: "Emily Davis",
    firm: "Cushman & Wakefield",
    headshotUrl: null,
    dealCount: 35,
    verifiedVolume: 187000000,
    avgDealSize: 5342857,
    isVerified: true,
    trend: "up",
  },
  {
    id: "5",
    rank: 5,
    name: "James Wilson",
    firm: "Newmark",
    headshotUrl: null,
    dealCount: 32,
    verifiedVolume: 165000000,
    avgDealSize: 5156250,
    isVerified: true,
    trend: "down",
  },
]

export function TopBrokersLeaderboard() {
  const [market, setMarket] = useState("dallas")
  const [assetType, setAssetType] = useState("all")
  const [timeRange, setTimeRange] = useState("12m")

  const formatVolume = (volume: number) => {
    if (volume >= 1000000000) {
      return `$${(volume / 1000000000).toFixed(1)}B`
    }
    return `$${(volume / 1000000).toFixed(0)}M`
  }

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
  }

  return (
    <div className="space-y-6">
      {/* Filters */}
      <div className="flex flex-wrap gap-4 justify-center md:justify-between">
        <div className="flex flex-wrap gap-2">
          <Select value={market} onValueChange={setMarket}>
            <SelectTrigger className="w-[140px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="dallas">Dallas</SelectItem>
              <SelectItem value="austin">Austin</SelectItem>
              <SelectItem value="houston">Houston</SelectItem>
              <SelectItem value="san-antonio">San Antonio</SelectItem>
            </SelectContent>
          </Select>

          <Select value={assetType} onValueChange={setAssetType}>
            <SelectTrigger className="w-[140px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Types</SelectItem>
              <SelectItem value="multifamily">Multifamily</SelectItem>
              <SelectItem value="office">Office</SelectItem>
              <SelectItem value="retail">Retail</SelectItem>
              <SelectItem value="industrial">Industrial</SelectItem>
            </SelectContent>
          </Select>

          <Select value={timeRange} onValueChange={setTimeRange}>
            <SelectTrigger className="w-[140px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="12m">Last 12 Months</SelectItem>
              <SelectItem value="24m">Last 24 Months</SelectItem>
              <SelectItem value="all">All Time</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <Button variant="outline" asChild>
          <Link href="/brokers">View All Brokers</Link>
        </Button>
      </div>

      {/* Leaderboard Table */}
      <div className="overflow-hidden rounded-lg border bg-card">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="border-b bg-muted/50">
              <tr className="text-left">
                <th className="px-6 py-4 text-sm font-semibold">Rank</th>
                <th className="px-6 py-4 text-sm font-semibold">Broker</th>
                <th className="px-6 py-4 text-sm font-semibold text-center">
                  <div className="flex items-center justify-center space-x-1">
                    <Building className="h-4 w-4" />
                    <span>Deals</span>
                  </div>
                </th>
                <th className="px-6 py-4 text-sm font-semibold text-right">
                  <div className="flex items-center justify-end space-x-1">
                    <DollarSign className="h-4 w-4" />
                    <span>Verified Volume</span>
                  </div>
                </th>
                <th className="px-6 py-4 text-sm font-semibold text-right">Avg Deal Size</th>
              </tr>
            </thead>
            <tbody>
              {mockBrokers.map((broker) => (
                <tr
                  key={broker.id}
                  className="border-b hover:bg-muted/30 transition-colors"
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-2">
                      <span className="text-2xl font-bold text-luxury-navy">
                        {broker.rank}
                      </span>
                      {broker.trend === "up" && (
                        <TrendingUp className="h-4 w-4 text-success" />
                      )}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <Link
                      href={`/brokers/${broker.id}`}
                      className="flex items-center space-x-3 group"
                    >
                      <Avatar className="h-10 w-10">
                        <AvatarImage src={broker.headshotUrl || undefined} />
                        <AvatarFallback className="bg-luxury-navy text-white">
                          {getInitials(broker.name)}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="flex items-center space-x-2">
                          <p className="font-semibold group-hover:text-luxury-gold transition-colors">
                            {broker.name}
                          </p>
                          {broker.isVerified && (
                            <CheckCircle className="h-4 w-4 text-success" />
                          )}
                        </div>
                        <p className="text-sm text-muted-foreground">{broker.firm}</p>
                      </div>
                    </Link>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <span className="font-mono font-semibold">{broker.dealCount}</span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <span className="font-mono font-semibold text-luxury-navy">
                      {formatVolume(broker.verifiedVolume)}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <span className="font-mono text-muted-foreground">
                      {formatVolume(broker.avgDealSize)}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* View More */}
      <div className="text-center">
        <Button variant="outline" size="lg" asChild>
          <Link href={`/markets/${market}`}>
            View Full {market.charAt(0).toUpperCase() + market.slice(1)} Leaderboard
          </Link>
        </Button>
      </div>
    </div>
  )
}