"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Building2, Menu, X } from "lucide-react"
import { useState } from "react"

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <nav className="container flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center space-x-2">
          <Building2 className="h-6 w-6 text-luxury-navy" />
          <span className="font-display text-xl font-semibold text-luxury-navy">
            A List CRE
          </span>
        </Link>

        <div className="hidden md:flex md:items-center md:space-x-8">
          <Link 
            href="/brokers" 
            className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
          >
            Brokers
          </Link>
          <Link 
            href="/deals" 
            className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
          >
            Recent Deals
          </Link>
          <Link 
            href="/markets" 
            className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
          >
            Markets
          </Link>
          <Button variant="outline" size="sm">
            List Your Deals
          </Button>
        </div>

        <button
          className="md:hidden"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? (
            <X className="h-6 w-6" />
          ) : (
            <Menu className="h-6 w-6" />
          )}
        </button>
      </nav>

      {mobileMenuOpen && (
        <div className="md:hidden border-t">
          <div className="container py-4 space-y-3">
            <Link 
              href="/brokers" 
              className="block text-sm font-medium text-muted-foreground hover:text-foreground"
              onClick={() => setMobileMenuOpen(false)}
            >
              Brokers
            </Link>
            <Link 
              href="/deals" 
              className="block text-sm font-medium text-muted-foreground hover:text-foreground"
              onClick={() => setMobileMenuOpen(false)}
            >
              Recent Deals
            </Link>
            <Link 
              href="/markets" 
              className="block text-sm font-medium text-muted-foreground hover:text-foreground"
              onClick={() => setMobileMenuOpen(false)}
            >
              Markets
            </Link>
            <Button variant="outline" size="sm" className="w-full">
              List Your Deals
            </Button>
          </div>
        </div>
      )}
    </header>
  )
}