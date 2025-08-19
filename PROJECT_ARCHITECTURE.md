# Next.js Project Architecture

## Folder Structure
```
dallas/
├── app/                          # Next.js App Router
│   ├── (auth)/                   # Auth group (future)
│   ├── (marketing)/              # Marketing pages group
│   │   ├── layout.tsx
│   │   └── page.tsx              # Homepage
│   ├── api/                      # API Routes
│   │   ├── brokers/
│   │   │   ├── [id]/
│   │   │   │   └── route.ts
│   │   │   ├── search/
│   │   │   │   └── route.ts
│   │   │   └── top/
│   │   │       └── route.ts
│   │   ├── deals/
│   │   │   ├── [id]/
│   │   │   │   └── route.ts
│   │   │   └── nearby/
│   │   │       └── route.ts
│   │   ├── geocode/
│   │   │   └── route.ts
│   │   └── import/
│   │       └── route.ts
│   ├── brokers/
│   │   ├── [id]/
│   │   │   └── page.tsx          # Broker profile
│   │   └── page.tsx              # Brokers listing
│   ├── deals/
│   │   ├── [id]/
│   │   │   └── page.tsx          # Deal detail
│   │   └── page.tsx              # Deals listing
│   ├── markets/
│   │   └── [market]/
│   │       └── page.tsx          # Market leaderboard
│   ├── globals.css
│   ├── layout.tsx                # Root layout
│   └── providers.tsx             # Client providers
│
├── components/
│   ├── ui/                       # shadcn/ui components
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   ├── dialog.tsx
│   │   ├── input.tsx
│   │   ├── select.tsx
│   │   ├── table.tsx
│   │   └── ...
│   ├── layout/
│   │   ├── header.tsx
│   │   ├── footer.tsx
│   │   ├── navigation.tsx
│   │   └── mobile-nav.tsx
│   ├── home/
│   │   ├── hero-search.tsx
│   │   ├── top-brokers-leaderboard.tsx
│   │   └── market-selector.tsx
│   ├── brokers/
│   │   ├── broker-card.tsx
│   │   ├── broker-stats.tsx
│   │   ├── broker-deals-list.tsx
│   │   └── broker-contact.tsx
│   ├── deals/
│   │   ├── deal-card.tsx
│   │   ├── deal-map.tsx
│   │   └── deal-details.tsx
│   ├── search/
│   │   ├── address-search.tsx
│   │   ├── search-filters.tsx
│   │   └── search-results.tsx
│   └── shared/
│       ├── map.tsx
│       ├── loading-skeleton.tsx
│       ├── error-boundary.tsx
│       └── data-table.tsx
│
├── lib/
│   ├── supabase/
│   │   ├── client.ts             # Browser client
│   │   ├── server.ts             # Server client
│   │   ├── middleware.ts         # Auth middleware
│   │   └── types.ts              # Generated types
│   ├── api/
│   │   ├── brokers.ts
│   │   ├── deals.ts
│   │   ├── properties.ts
│   │   └── geocoding.ts
│   ├── hooks/
│   │   ├── use-brokers.ts
│   │   ├── use-deals.ts
│   │   ├── use-search.ts
│   │   └── use-debounce.ts
│   ├── utils/
│   │   ├── format.ts             # Number/date formatting
│   │   ├── validation.ts         # Zod schemas
│   │   ├── constants.ts
│   │   └── cn.ts                 # Class name helper
│   └── types/
│       ├── broker.ts
│       ├── deal.ts
│       ├── property.ts
│       └── api.ts
│
├── public/
│   ├── images/
│   ├── favicon.ico
│   └── og-image.png
│
├── styles/
│   └── globals.css               # Tailwind directives
│
├── tests/
│   ├── unit/
│   ├── integration/
│   └── e2e/
│
├── scripts/
│   ├── import-data.ts
│   ├── geocode-addresses.ts
│   └── refresh-stats.ts
│
├── supabase/
│   ├── migrations/               # SQL migrations
│   ├── functions/                # Edge functions
│   └── seed.sql                  # Seed data
│
├── .env.local
├── .env.example
├── .eslintrc.json
├── .gitignore
├── components.json               # shadcn/ui config
├── next.config.js
├── package.json
├── tailwind.config.ts
├── tsconfig.json
└── README.md
```

## Key Components Architecture

### 1. Homepage Hero Search Component
```typescript
// components/home/hero-search.tsx
interface HeroSearchProps {
  onSearch: (results: SearchResults) => void;
}

export function HeroSearch({ onSearch }: HeroSearchProps) {
  // Address autocomplete
  // Geocoding on selection
  // Instant preview of nearby brokers
  // Smooth animation to results
}
```

### 2. Top Brokers Leaderboard
```typescript
// components/home/top-brokers-leaderboard.tsx
interface LeaderboardProps {
  market: string;
  assetType: AssetType;
  timeRange: TimeRange;
}

export function TopBrokersLeaderboard({ market, assetType, timeRange }: LeaderboardProps) {
  // Server-side data fetching
  // Responsive table with sorting
  // Click to broker profile
  // Verified badge for volume
}
```

### 3. Broker Profile Layout
```typescript
// app/brokers/[id]/page.tsx
interface BrokerProfileProps {
  params: { id: string };
  searchParams: { address?: string; radius?: string };
}

export default async function BrokerProfile({ params, searchParams }: BrokerProfileProps) {
  // Context-aware stats (if from search)
  // Performance metrics
  // Recent deals with map
  // Contact CTAs
}
```

### 4. Deal Map Component
```typescript
// components/deals/deal-map.tsx
interface DealMapProps {
  deals: Deal[];
  center?: [number, number];
  radius?: number;
}

export function DealMap({ deals, center, radius }: DealMapProps) {
  // Mapbox GL integration
  // Custom markers for deals
  // Radius overlay if applicable
  // Popup with deal summary
}
```

## Data Fetching Patterns

### Server Components (Default)
```typescript
// Fetch data directly in server components
async function BrokersList() {
  const brokers = await supabase
    .from('top_brokers_by_market_mv')
    .select('*')
    .eq('market_id', marketId)
    .limit(10);
  
  return <BrokersTable data={brokers} />;
}
```

### Client Components (Interactive)
```typescript
// Use React Query for client-side fetching
function SearchResults() {
  const { data, isLoading } = useQuery({
    queryKey: ['nearby-brokers', lat, lng, radius],
    queryFn: () => fetchNearbyBrokers(lat, lng, radius),
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
}
```

### API Routes Pattern
```typescript
// app/api/brokers/top/route.ts
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const market = searchParams.get('market');
  
  const data = await supabase
    .rpc('get_top_brokers', { market_id: market });
  
  return NextResponse.json(data);
}
```

## State Management

### Search State
```typescript
// lib/store/search.ts
interface SearchState {
  address: string;
  coordinates: [number, number] | null;
  radius: number;
  filters: SearchFilters;
}

// Use Zustand for global search state
const useSearchStore = create<SearchState>((set) => ({
  address: '',
  coordinates: null,
  radius: 3,
  filters: defaultFilters,
  setAddress: (address) => set({ address }),
  // ...
}));
```

### Cache Strategy
- Server-side: ISR with 60-second revalidation for profiles
- Client-side: React Query with 5-minute stale time
- Materialized views: Nightly refresh
- CDN: Static assets cached at edge

## Performance Optimizations

### Image Optimization
```typescript
// Use Next.js Image for all images
import Image from 'next/image';

<Image
  src={broker.headshot_url}
  alt={broker.name}
  width={200}
  height={200}
  className="rounded-full"
  placeholder="blur"
  priority={false}
/>
```

### Code Splitting
```typescript
// Dynamic imports for heavy components
const Map = dynamic(() => import('@/components/shared/map'), {
  loading: () => <MapSkeleton />,
  ssr: false,
});
```

### Database Query Optimization
- Use materialized views for complex aggregations
- Implement cursor-based pagination
- Add proper indexes for all query patterns
- Use database functions for complex calculations

## SEO & Meta Tags

### Dynamic Meta Tags
```typescript
// app/brokers/[id]/page.tsx
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const broker = await getBroker(params.id);
  
  return {
    title: `${broker.name} - Top CRE Broker | A List CRE`,
    description: `View ${broker.name}'s commercial real estate deals and performance metrics.`,
    openGraph: {
      images: [broker.headshot_url],
    },
  };
}
```

### Structured Data
```typescript
// Add JSON-LD for better SEO
const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'RealEstateAgent',
  name: broker.name,
  image: broker.headshot_url,
  telephone: broker.phone,
  // ...
};
```

## Error Handling

### Error Boundaries
```typescript
// components/shared/error-boundary.tsx
export function ErrorBoundary({ children }: { children: React.ReactNode }) {
  // Graceful error handling
  // Log to monitoring service
  // Show user-friendly message
}
```

### API Error Responses
```typescript
// Consistent error format
interface ApiError {
  error: string;
  message: string;
  statusCode: number;
  timestamp: string;
}
```

## Testing Strategy

### Unit Tests
- Utility functions
- Data formatting
- Validation logic

### Integration Tests
- API endpoints
- Database queries
- Supabase RLS policies

### E2E Tests
- Search flow
- Broker profile viewing
- Deal browsing
- Mobile responsiveness