export interface Broker {
  id: string
  firstName: string
  lastName: string
  email: string
  phone?: string
  title?: string
  bio?: string
  headshotUrl?: string
  linkedinUrl?: string
  yearsExperience?: number
  firmId?: string
  firm?: Firm
  isVerified: boolean
  createdAt: string
  updatedAt: string
}

export interface Firm {
  id: string
  name: string
  website?: string
  logoUrl?: string
  headquartersCity?: string
  headquartersState?: string
  employeeCount?: number
  foundedYear?: number
  createdAt: string
  updatedAt: string
}

export interface Property {
  id: string
  address: string
  city: string
  state: string
  zipCode?: string
  marketId?: string
  market?: Market
  assetTypeId?: string
  assetType?: AssetType
  units?: number
  squareFootage?: number
  yearBuilt?: number
  propertyClass?: string
  coordinates?: {
    lat: number
    lng: number
  }
  createdAt: string
  updatedAt: string
}

export interface Deal {
  id: string
  propertyId: string
  property?: Property
  salePrice?: number
  pricePerUnit?: number
  pricePerSqft?: number
  capRate?: number
  closeDate: string
  priceVerified: boolean
  priceSource?: 'broker_verified' | 'public_record' | 'estimated'
  buyerEntity?: string
  sellerEntity?: string
  financingType?: string
  brokers?: DealBroker[]
  createdAt: string
  updatedAt: string
}

export interface DealBroker {
  id: string
  dealId: string
  brokerId: string
  broker?: Broker
  role: 'lead' | 'co-broker' | 'buyer_rep' | 'seller_rep'
  commissionPercentage?: number
  createdAt: string
}

export interface Market {
  id: string
  name: string
  state: string
  metroArea?: string
  population?: number
  medianHomePrice?: number
  createdAt: string
}

export interface AssetType {
  id: string
  name: string
  category?: string
  createdAt: string
}

export interface BrokerStats {
  totalDeals: number
  verifiedVolume: number
  totalVolume?: number
  avgDealSize: number
  lastDealDate?: string
  marketRank?: number
}

export interface SearchFilters {
  market?: string
  assetType?: string
  minPrice?: number
  maxPrice?: number
  startDate?: string
  endDate?: string
  verified?: boolean
}