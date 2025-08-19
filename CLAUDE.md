# A List CRE - Project Instructions

## Project Overview
A List CRE is a premium commercial real estate platform focused on broker discovery by property owners. The platform showcases top-performing brokers through data-driven leaderboards and enables owners to find brokers based on their track record in specific geographic areas.

## Design Philosophy
- **HIGH-END AESTHETIC**: Premium, sophisticated, minimal design
- **Professional**: Trust-inducing, data-focused, clean typography
- **Performance**: Fast, responsive, optimized for search and discovery
- **Mobile-first**: Fully responsive with emphasis on mobile UX

## Tech Stack
- **Framework**: Next.js 14+ (App Router)
- **Database**: Supabase (PostgreSQL + PostGIS)
- **Hosting**: Vercel
- **UI Components**: shadcn/ui
- **Styling**: Tailwind CSS
- **Type Safety**: TypeScript (strict mode)
- **Maps**: Mapbox GL JS
- **Testing**: Vitest + React Testing Library
- **Analytics**: Vercel Analytics + PostHog

## Code Standards

### TypeScript
- Strict mode enabled
- Explicit return types for all functions
- Proper error handling with Result types where applicable
- Zod for runtime validation of external data

### Component Architecture
```typescript
// Always use this pattern for components
interface ComponentProps {
  // Explicit prop types
}

export function ComponentName({ props }: ComponentProps) {
  // Functional components only
  // Hooks at the top
  // Early returns for edge cases
  // Clear render logic
}
```

### Database Queries
- Use Supabase RPC for complex queries
- Implement proper RLS policies
- Cache aggressively with React Query
- Use database views for complex aggregations

### Testing Requirements
- Unit tests for all utility functions
- Integration tests for API routes
- Component tests for critical user flows
- E2E tests for main user journeys

## Design System

### Colors
```css
--primary: luxury real estate navy (#0A1628)
--accent: premium gold (#D4AF37)
--background: clean white (#FFFFFF)
--surface: light gray (#F8F9FA)
--text-primary: rich black (#1A1A1A)
--text-secondary: muted gray (#6B7280)
--success: verified green (#10B981)
--border: subtle gray (#E5E7EB)
```

### Typography
- Headings: Inter or SF Pro Display (clean, modern)
- Body: Inter or SF Pro Text
- Data tables: Mono font for numbers

### Layout Principles
- Maximum content width: 1440px
- Generous whitespace
- Card-based layouts with subtle shadows
- Sticky headers and smart navigation
- Focus on data visualization

## Feature Implementation Priority

### Tier 1 - MVP (Current Focus)
1. **Homepage with Hero Search**
   - Address autocomplete with geocoding
   - Instant results preview
   - Top brokers leaderboard

2. **Broker Profiles**
   - Performance metrics
   - Deal history with map
   - Professional headshots
   - Contact information

3. **Deal Pages**
   - Comprehensive deal details
   - Interactive map
   - Related deals
   - Broker attribution

4. **Search & Discovery**
   - Location-based search
   - Advanced filters
   - Sort by performance metrics

### Data Model Requirements
- PostGIS for geographic queries
- Materialized views for performance
- Proper indexing strategy
- Data validation on import

## API Design Principles
- RESTful where possible
- GraphQL for complex queries (future)
- Proper error handling
- Rate limiting
- Response caching

## Performance Targets
- Lighthouse score: 95+
- First contentful paint: <1s
- Time to interactive: <2s
- Search results: <500ms

## Security Requirements
- Row Level Security (RLS) in Supabase
- Input sanitization
- CORS properly configured
- Rate limiting on all endpoints
- No sensitive data in client

## Development Workflow
1. Feature branch from main
2. Implement with tests
3. Run linting and type checking
4. Manual testing on preview deployment
5. Code review
6. Merge to main (auto-deploy)

## Key Commands
```bash
npm run dev        # Start development server
npm run build      # Build for production
npm run test       # Run test suite
npm run lint       # Lint code
npm run typecheck  # TypeScript validation
npm run db:migrate # Run database migrations
npm run db:seed    # Seed sample data
```

## Environment Variables
```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
NEXT_PUBLIC_MAPBOX_TOKEN=
NEXT_PUBLIC_SITE_URL=
```

## Import/Export Data Format
Standard CSV columns for broker deal imports:
- Address, City, State, Market
- Asset Type (Multifamily, Office, Retail, Industrial)
- Units, Square Footage
- Sale Price, Close Date
- Lead Broker(s), Co-Broker(s), Firm

## Testing Checklist
- [ ] Address search returns accurate results
- [ ] Broker profiles load with correct stats
- [ ] Leaderboard updates reflect data changes
- [ ] Mobile responsive on all breakpoints
- [ ] Maps render correctly
- [ ] Contact information copy works
- [ ] Filters produce expected results
- [ ] Page load performance meets targets

## Deployment Notes
- Vercel auto-deploys from main branch
- Preview deployments for all PRs
- Environment variables set in Vercel dashboard
- Database migrations run before deployment
- Edge functions for geocoding

## Growth Metrics to Track
- Daily active users
- Searches performed
- Broker profiles viewed
- Contact information copied
- Time on site
- Geographic distribution of searches

## Future Enhancements (Post-MVP)
- Broker authentication and profiles
- Deal verification workflow
- Advanced analytics dashboard
- Email notifications
- Social sharing optimization
- Submarket boundary definitions
- AI-powered broker matching