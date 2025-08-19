"use client"

import { useState } from "react"
import { Search, MapPin, Loader2 } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { useRouter } from "next/navigation"

export function HeroSearch() {
  const [address, setAddress] = useState("")
  const [isSearching, setIsSearching] = useState(false)
  const [suggestions, setSuggestions] = useState<string[]>([])
  const [showSuggestions, setShowSuggestions] = useState(false)
  const router = useRouter()

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!address.trim()) return

    setIsSearching(true)
    
    // For now, redirect to a search results page
    // In production, this would geocode and search
    router.push(`/search?address=${encodeURIComponent(address)}`)
  }

  const handleAddressChange = (value: string) => {
    setAddress(value)
    
    // Mock suggestions - in production, this would call a geocoding API
    if (value.length > 2) {
      setSuggestions([
        "2000 Ross Ave, Dallas, TX 75201",
        "100 Congress Ave, Austin, TX 78701",
        "1000 Main St, Houston, TX 77002",
      ])
      setShowSuggestions(true)
    } else {
      setShowSuggestions(false)
    }
  }

  const selectSuggestion = (suggestion: string) => {
    setAddress(suggestion)
    setShowSuggestions(false)
  }

  return (
    <div className="relative w-full max-w-2xl mx-auto">
      <form onSubmit={handleSearch} className="relative">
        <div className="relative flex items-center">
          <MapPin className="absolute left-4 h-5 w-5 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Enter property address (e.g., 2000 Ross Ave, Dallas, TX)"
            value={address}
            onChange={(e) => handleAddressChange(e.target.value)}
            onFocus={() => address.length > 2 && setShowSuggestions(true)}
            className="h-14 pl-12 pr-32 text-base shadow-lg border-0 focus-visible:ring-2 focus-visible:ring-luxury-gold"
          />
          <Button
            type="submit"
            disabled={isSearching || !address.trim()}
            className="absolute right-2 h-10 px-6 bg-luxury-navy hover:bg-luxury-navy/90"
          >
            {isSearching ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Searching
              </>
            ) : (
              <>
                <Search className="mr-2 h-4 w-4" />
                Search
              </>
            )}
          </Button>
        </div>
      </form>

      {/* Address Suggestions Dropdown */}
      {showSuggestions && suggestions.length > 0 && (
        <div className="absolute z-10 w-full mt-2 bg-white rounded-lg shadow-xl border">
          {suggestions.map((suggestion, index) => (
            <button
              key={index}
              onClick={() => selectSuggestion(suggestion)}
              className="w-full px-4 py-3 text-left hover:bg-muted/50 transition-colors first:rounded-t-lg last:rounded-b-lg flex items-center space-x-2"
            >
              <MapPin className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm">{suggestion}</span>
            </button>
          ))}
        </div>
      )}

      <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-sm text-muted-foreground">
        <span>Popular searches:</span>
        <button 
          onClick={() => setAddress("Dallas, TX")}
          className="text-luxury-navy hover:text-luxury-gold transition-colors font-medium"
        >
          Dallas
        </button>
        <span>•</span>
        <button 
          onClick={() => setAddress("Austin, TX")}
          className="text-luxury-navy hover:text-luxury-gold transition-colors font-medium"
        >
          Austin
        </button>
        <span>•</span>
        <button 
          onClick={() => setAddress("Houston, TX")}
          className="text-luxury-navy hover:text-luxury-gold transition-colors font-medium"
        >
          Houston
        </button>
      </div>
    </div>
  )
}