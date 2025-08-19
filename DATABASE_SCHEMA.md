# Database Schema Design

## Core Tables

### brokers
```sql
CREATE TABLE brokers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR(255) UNIQUE NOT NULL,
  first_name VARCHAR(100) NOT NULL,
  last_name VARCHAR(100) NOT NULL,
  phone VARCHAR(20),
  title VARCHAR(200),
  bio TEXT,
  headshot_url TEXT,
  linkedin_url TEXT,
  years_experience INTEGER,
  firm_id UUID REFERENCES firms(id),
  is_verified BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_brokers_firm ON brokers(firm_id);
CREATE INDEX idx_brokers_name ON brokers(last_name, first_name);
```

### firms
```sql
CREATE TABLE firms (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(255) UNIQUE NOT NULL,
  website TEXT,
  logo_url TEXT,
  headquarters_city VARCHAR(100),
  headquarters_state VARCHAR(2),
  employee_count INTEGER,
  founded_year INTEGER,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_firms_name ON firms(name);
```

### properties
```sql
CREATE TABLE properties (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  address VARCHAR(255) NOT NULL,
  city VARCHAR(100) NOT NULL,
  state VARCHAR(2) NOT NULL,
  zip_code VARCHAR(10),
  market_id UUID REFERENCES markets(id),
  asset_type_id UUID REFERENCES asset_types(id),
  units INTEGER,
  square_footage INTEGER,
  year_built INTEGER,
  property_class VARCHAR(10),
  geom GEOGRAPHY(POINT, 4326),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_properties_location ON properties USING GIST(geom);
CREATE INDEX idx_properties_market ON properties(market_id);
CREATE INDEX idx_properties_asset_type ON properties(asset_type_id);
CREATE INDEX idx_properties_address ON properties(address, city, state);
```

### deals
```sql
CREATE TABLE deals (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  property_id UUID REFERENCES properties(id) NOT NULL,
  sale_price DECIMAL(15, 2),
  price_per_unit DECIMAL(12, 2),
  price_per_sqft DECIMAL(10, 2),
  cap_rate DECIMAL(5, 2),
  close_date DATE NOT NULL,
  price_verified BOOLEAN DEFAULT false,
  price_source VARCHAR(50), -- 'broker_verified', 'public_record', 'estimated'
  buyer_entity VARCHAR(255),
  seller_entity VARCHAR(255),
  financing_type VARCHAR(50),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_deals_property ON deals(property_id);
CREATE INDEX idx_deals_close_date ON deals(close_date DESC);
CREATE INDEX idx_deals_price ON deals(sale_price) WHERE sale_price IS NOT NULL;
```

### deal_brokers
```sql
CREATE TABLE deal_brokers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  deal_id UUID REFERENCES deals(id) NOT NULL,
  broker_id UUID REFERENCES brokers(id) NOT NULL,
  role VARCHAR(50) NOT NULL, -- 'lead', 'co-broker', 'buyer_rep', 'seller_rep'
  commission_percentage DECIMAL(5, 2),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(deal_id, broker_id, role)
);

CREATE INDEX idx_deal_brokers_deal ON deal_brokers(deal_id);
CREATE INDEX idx_deal_brokers_broker ON deal_brokers(broker_id);
```

### markets
```sql
CREATE TABLE markets (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(100) UNIQUE NOT NULL,
  state VARCHAR(2),
  metro_area VARCHAR(100),
  population INTEGER,
  median_home_price DECIMAL(12, 2),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO markets (name, state, metro_area) VALUES
  ('Dallas', 'TX', 'Dallas-Fort Worth'),
  ('Austin', 'TX', 'Austin'),
  ('Houston', 'TX', 'Houston'),
  ('San Antonio', 'TX', 'San Antonio'),
  ('Phoenix', 'AZ', 'Phoenix'),
  ('Atlanta', 'GA', 'Atlanta');
```

### asset_types
```sql
CREATE TABLE asset_types (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(50) UNIQUE NOT NULL,
  category VARCHAR(50),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO asset_types (name, category) VALUES
  ('Multifamily', 'Residential'),
  ('Office', 'Commercial'),
  ('Retail', 'Commercial'),
  ('Industrial', 'Commercial'),
  ('Mixed-Use', 'Special'),
  ('Land', 'Special'),
  ('Hospitality', 'Special');
```

## Materialized Views

### broker_stats_mv
```sql
CREATE MATERIALIZED VIEW broker_stats_mv AS
SELECT 
  b.id AS broker_id,
  b.firm_id,
  m.id AS market_id,
  at.id AS asset_type_id,
  DATE_TRUNC('month', d.close_date) AS month,
  COUNT(DISTINCT d.id) AS deal_count,
  SUM(d.sale_price) FILTER (WHERE d.price_verified = true) AS verified_volume,
  SUM(d.sale_price) AS total_volume,
  AVG(d.sale_price) AS avg_deal_size,
  MAX(d.close_date) AS last_deal_date
FROM brokers b
JOIN deal_brokers db ON b.id = db.broker_id
JOIN deals d ON db.deal_id = d.id
JOIN properties p ON d.property_id = p.id
JOIN markets m ON p.market_id = m.id
JOIN asset_types at ON p.asset_type_id = at.id
GROUP BY b.id, b.firm_id, m.id, at.id, DATE_TRUNC('month', d.close_date);

CREATE INDEX idx_broker_stats_broker ON broker_stats_mv(broker_id);
CREATE INDEX idx_broker_stats_market ON broker_stats_mv(market_id);
CREATE INDEX idx_broker_stats_month ON broker_stats_mv(month DESC);
```

### top_brokers_by_market_mv
```sql
CREATE MATERIALIZED VIEW top_brokers_by_market_mv AS
SELECT 
  broker_id,
  market_id,
  asset_type_id,
  deal_count_12m,
  verified_volume_12m,
  total_volume_12m,
  RANK() OVER (
    PARTITION BY market_id, asset_type_id 
    ORDER BY deal_count_12m DESC, verified_volume_12m DESC
  ) AS market_rank
FROM (
  SELECT 
    broker_id,
    market_id,
    asset_type_id,
    SUM(deal_count) AS deal_count_12m,
    SUM(verified_volume) AS verified_volume_12m,
    SUM(total_volume) AS total_volume_12m
  FROM broker_stats_mv
  WHERE month >= CURRENT_DATE - INTERVAL '12 months'
  GROUP BY broker_id, market_id, asset_type_id
) recent_stats;

CREATE INDEX idx_top_brokers_market_rank ON top_brokers_by_market_mv(market_id, market_rank);
```

## Functions

### get_nearby_brokers
```sql
CREATE OR REPLACE FUNCTION get_nearby_brokers(
  lat FLOAT,
  lng FLOAT,
  radius_miles INTEGER DEFAULT 3,
  limit_count INTEGER DEFAULT 10
)
RETURNS TABLE (
  broker_id UUID,
  broker_name TEXT,
  firm_name TEXT,
  deal_count INTEGER,
  verified_volume DECIMAL,
  avg_distance_miles FLOAT
) AS $$
BEGIN
  RETURN QUERY
  SELECT 
    b.id AS broker_id,
    b.first_name || ' ' || b.last_name AS broker_name,
    f.name AS firm_name,
    COUNT(DISTINCT d.id)::INTEGER AS deal_count,
    SUM(d.sale_price) FILTER (WHERE d.price_verified = true) AS verified_volume,
    AVG(ST_Distance(p.geom::geography, ST_MakePoint(lng, lat)::geography) / 1609.34)::FLOAT AS avg_distance_miles
  FROM brokers b
  LEFT JOIN firms f ON b.firm_id = f.id
  JOIN deal_brokers db ON b.id = db.broker_id
  JOIN deals d ON db.deal_id = d.id
  JOIN properties p ON d.property_id = p.id
  WHERE 
    ST_DWithin(p.geom::geography, ST_MakePoint(lng, lat)::geography, radius_miles * 1609.34)
    AND d.close_date >= CURRENT_DATE - INTERVAL '24 months'
  GROUP BY b.id, b.first_name, b.last_name, f.name
  ORDER BY deal_count DESC, verified_volume DESC
  LIMIT limit_count;
END;
$$ LANGUAGE plpgsql;
```

### get_nearby_deals
```sql
CREATE OR REPLACE FUNCTION get_nearby_deals(
  lat FLOAT,
  lng FLOAT,
  radius_miles INTEGER DEFAULT 3,
  months_back INTEGER DEFAULT 12,
  limit_count INTEGER DEFAULT 50
)
RETURNS TABLE (
  deal_id UUID,
  property_address TEXT,
  sale_price DECIMAL,
  close_date DATE,
  asset_type VARCHAR,
  distance_miles FLOAT
) AS $$
BEGIN
  RETURN QUERY
  SELECT 
    d.id AS deal_id,
    p.address || ', ' || p.city || ', ' || p.state AS property_address,
    d.sale_price,
    d.close_date,
    at.name AS asset_type,
    (ST_Distance(p.geom::geography, ST_MakePoint(lng, lat)::geography) / 1609.34)::FLOAT AS distance_miles
  FROM deals d
  JOIN properties p ON d.property_id = p.id
  JOIN asset_types at ON p.asset_type_id = at.id
  WHERE 
    ST_DWithin(p.geom::geography, ST_MakePoint(lng, lat)::geography, radius_miles * 1609.34)
    AND d.close_date >= CURRENT_DATE - INTERVAL '1 month' * months_back
  ORDER BY d.close_date DESC, distance_miles ASC
  LIMIT limit_count;
END;
$$ LANGUAGE plpgsql;
```

## Row Level Security Policies

```sql
-- Enable RLS on all tables
ALTER TABLE brokers ENABLE ROW LEVEL SECURITY;
ALTER TABLE firms ENABLE ROW LEVEL SECURITY;
ALTER TABLE properties ENABLE ROW LEVEL SECURITY;
ALTER TABLE deals ENABLE ROW LEVEL SECURITY;
ALTER TABLE deal_brokers ENABLE ROW LEVEL SECURITY;

-- Public read access for all tables (MVP)
CREATE POLICY "Public read access" ON brokers FOR SELECT USING (true);
CREATE POLICY "Public read access" ON firms FOR SELECT USING (true);
CREATE POLICY "Public read access" ON properties FOR SELECT USING (true);
CREATE POLICY "Public read access" ON deals FOR SELECT USING (true);
CREATE POLICY "Public read access" ON deal_brokers FOR SELECT USING (true);

-- Admin write access (service role only)
CREATE POLICY "Service role full access" ON brokers FOR ALL USING (auth.jwt() ->> 'role' = 'service_role');
CREATE POLICY "Service role full access" ON firms FOR ALL USING (auth.jwt() ->> 'role' = 'service_role');
CREATE POLICY "Service role full access" ON properties FOR ALL USING (auth.jwt() ->> 'role' = 'service_role');
CREATE POLICY "Service role full access" ON deals FOR ALL USING (auth.jwt() ->> 'role' = 'service_role');
CREATE POLICY "Service role full access" ON deal_brokers FOR ALL USING (auth.jwt() ->> 'role' = 'service_role');
```

## Indexes Summary
- Geospatial index on properties.geom for radius queries
- Foreign key indexes for all relationships
- Composite indexes on frequently queried combinations
- Partial indexes where appropriate (e.g., verified prices only)

## Refresh Strategy
```sql
-- Refresh materialized views nightly
REFRESH MATERIALIZED VIEW CONCURRENTLY broker_stats_mv;
REFRESH MATERIALIZED VIEW CONCURRENTLY top_brokers_by_market_mv;
```