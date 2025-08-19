# API Documentation

## Overview
All API endpoints follow RESTful conventions and return JSON responses. Authentication is not required for public endpoints in MVP.

## Base URL
```
Production: https://alistcre.com/api
Development: http://localhost:3000/api
```

## Response Format
```typescript
interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: {
    code: string;
    message: string;
    details?: any;
  };
  meta?: {
    timestamp: string;
    version: string;
  };
}
```

## Endpoints

### Geocoding

#### `GET /api/geocode`
Geocode an address to coordinates

**Query Parameters:**
- `address` (string, required): Full address to geocode

**Response:**
```json
{
  "success": true,
  "data": {
    "address": "2000 Ross Ave, Dallas, TX 75201",
    "coordinates": {
      "lat": 32.7866,
      "lng": -96.8057
    },
    "components": {
      "street": "2000 Ross Ave",
      "city": "Dallas",
      "state": "TX",
      "zip": "75201"
    },
    "confidence": 0.95
  }
}
```

#### `POST /api/geocode/batch`
Batch geocode multiple addresses

**Request Body:**
```json
{
  "addresses": [
    "2000 Ross Ave, Dallas, TX",
    "100 Congress Ave, Austin, TX"
  ]
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "results": [
      {
        "address": "2000 Ross Ave, Dallas, TX",
        "coordinates": { "lat": 32.7866, "lng": -96.8057 },
        "success": true
      }
    ],
    "successful": 2,
    "failed": 0
  }
}
```

### Brokers

#### `GET /api/brokers`
List all brokers with filtering

**Query Parameters:**
- `market` (string): Filter by market ID
- `firm` (string): Filter by firm ID
- `assetType` (string): Filter by asset type
- `verified` (boolean): Only verified brokers
- `limit` (number): Results per page (default: 20, max: 100)
- `offset` (number): Pagination offset
- `sort` (string): Sort field (deals_count, volume, name)
- `order` (string): Sort order (asc, desc)

**Response:**
```json
{
  "success": true,
  "data": {
    "brokers": [
      {
        "id": "uuid",
        "firstName": "John",
        "lastName": "Smith",
        "email": "john@firm.com",
        "phone": "214-555-0100",
        "title": "Senior Vice President",
        "headshotUrl": "https://...",
        "firm": {
          "id": "uuid",
          "name": "CBRE",
          "logoUrl": "https://..."
        },
        "stats": {
          "totalDeals": 45,
          "verifiedVolume": 250000000,
          "avgDealSize": 5555555,
          "lastDealDate": "2024-01-15"
        },
        "isVerified": true
      }
    ],
    "total": 150,
    "hasMore": true
  }
}
```

#### `GET /api/brokers/[id]`
Get single broker profile

**Response:**
```json
{
  "success": true,
  "data": {
    "broker": {
      "id": "uuid",
      "firstName": "John",
      "lastName": "Smith",
      "bio": "20+ years experience...",
      "linkedinUrl": "https://linkedin.com/in/...",
      "yearsExperience": 20,
      "markets": ["Dallas", "Austin"],
      "specialties": ["Multifamily", "Office"],
      "recentDeals": [
        {
          "id": "uuid",
          "property": {
            "address": "123 Main St",
            "city": "Dallas"
          },
          "salePrice": 15000000,
          "closeDate": "2024-01-15",
          "role": "lead"
        }
      ],
      "performanceByMarket": {
        "Dallas": {
          "deals": 30,
          "volume": 180000000
        }
      }
    }
  }
}
```

#### `GET /api/brokers/top`
Get top brokers leaderboard

**Query Parameters:**
- `market` (string, required): Market ID
- `assetType` (string): Asset type filter (default: all)
- `period` (string): Time period (12m, 24m, all)
- `limit` (number): Number of results (default: 10)

**Response:**
```json
{
  "success": true,
  "data": {
    "leaderboard": [
      {
        "rank": 1,
        "broker": {
          "id": "uuid",
          "name": "John Smith",
          "firm": "CBRE",
          "headshotUrl": "https://..."
        },
        "metrics": {
          "dealCount": 45,
          "verifiedVolume": 250000000,
          "avgDealSize": 5555555,
          "marketShare": 0.12
        }
      }
    ],
    "market": "Dallas",
    "period": "12m",
    "lastUpdated": "2024-01-20T08:00:00Z"
  }
}
```

#### `GET /api/brokers/search`
Search brokers by name or firm

**Query Parameters:**
- `q` (string, required): Search query
- `limit` (number): Results limit (default: 10)

**Response:**
```json
{
  "success": true,
  "data": {
    "results": [
      {
        "id": "uuid",
        "name": "John Smith",
        "firm": "CBRE",
        "matchType": "name",
        "score": 0.95
      }
    ]
  }
}
```

#### `GET /api/brokers/nearby`
Get brokers by location

**Query Parameters:**
- `lat` (number, required): Latitude
- `lng` (number, required): Longitude
- `radius` (number): Radius in miles (default: 3)
- `limit` (number): Results limit (default: 10)

**Response:**
```json
{
  "success": true,
  "data": {
    "brokers": [
      {
        "broker": {
          "id": "uuid",
          "name": "John Smith",
          "firm": "CBRE"
        },
        "stats": {
          "nearbyDeals": 12,
          "nearbyVolume": 85000000,
          "avgDistance": 1.2
        }
      }
    ],
    "location": {
      "lat": 32.7866,
      "lng": -96.8057,
      "radius": 3
    }
  }
}
```

### Deals

#### `GET /api/deals`
List all deals with filtering

**Query Parameters:**
- `market` (string): Market filter
- `assetType` (string): Asset type filter
- `minPrice` (number): Minimum price
- `maxPrice` (number): Maximum price
- `startDate` (string): Close date start (YYYY-MM-DD)
- `endDate` (string): Close date end
- `verified` (boolean): Only verified prices
- `limit` (number): Results per page
- `offset` (number): Pagination offset

**Response:**
```json
{
  "success": true,
  "data": {
    "deals": [
      {
        "id": "uuid",
        "property": {
          "address": "123 Main St",
          "city": "Dallas",
          "state": "TX",
          "assetType": "Multifamily",
          "units": 250,
          "squareFootage": 225000
        },
        "salePrice": 45000000,
        "pricePerUnit": 180000,
        "pricePerSqft": 200,
        "capRate": 5.5,
        "closeDate": "2024-01-15",
        "priceVerified": true,
        "brokers": [
          {
            "id": "uuid",
            "name": "John Smith",
            "role": "lead"
          }
        ]
      }
    ],
    "total": 500,
    "aggregates": {
      "totalVolume": 2500000000,
      "avgPrice": 5000000,
      "dealCount": 500
    }
  }
}
```

#### `GET /api/deals/[id]`
Get single deal details

**Response:**
```json
{
  "success": true,
  "data": {
    "deal": {
      "id": "uuid",
      "property": {
        "id": "uuid",
        "address": "123 Main St",
        "city": "Dallas",
        "coordinates": {
          "lat": 32.7866,
          "lng": -96.8057
        },
        "details": {
          "yearBuilt": 2015,
          "propertyClass": "A",
          "amenities": ["Pool", "Gym", "Parking"]
        }
      },
      "transaction": {
        "salePrice": 45000000,
        "closeDate": "2024-01-15",
        "buyer": "Investment Fund LLC",
        "seller": "Development Group Inc",
        "financingType": "conventional"
      },
      "brokers": [
        {
          "broker": {
            "id": "uuid",
            "name": "John Smith",
            "firm": "CBRE"
          },
          "role": "lead",
          "side": "seller"
        }
      ],
      "nearbyDeals": [
        {
          "id": "uuid",
          "address": "456 Main St",
          "distance": 0.3,
          "salePrice": 35000000
        }
      ]
    }
  }
}
```

#### `GET /api/deals/nearby`
Get deals near a location

**Query Parameters:**
- `lat` (number, required): Latitude
- `lng` (number, required): Longitude
- `radius` (number): Radius in miles (default: 3)
- `months` (number): Months back (default: 12)
- `limit` (number): Results limit (default: 50)

**Response:**
```json
{
  "success": true,
  "data": {
    "deals": [
      {
        "id": "uuid",
        "address": "123 Main St",
        "salePrice": 45000000,
        "closeDate": "2024-01-15",
        "distance": 0.5,
        "assetType": "Multifamily"
      }
    ],
    "center": {
      "lat": 32.7866,
      "lng": -96.8057
    },
    "radius": 3,
    "total": 25
  }
}
```

### Markets

#### `GET /api/markets`
List all available markets

**Response:**
```json
{
  "success": true,
  "data": {
    "markets": [
      {
        "id": "uuid",
        "name": "Dallas",
        "state": "TX",
        "metroArea": "Dallas-Fort Worth",
        "stats": {
          "totalDeals": 500,
          "totalVolume": 2500000000,
          "topAssetType": "Multifamily",
          "avgCapRate": 5.5
        }
      }
    ]
  }
}
```

### Import

#### `POST /api/import/deals`
Import deals from CSV (Admin only)

**Request Body:**
```json
{
  "csv": "base64_encoded_csv_content",
  "options": {
    "validateOnly": false,
    "geocode": true,
    "updateExisting": false
  }
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "imported": 45,
    "updated": 5,
    "failed": 2,
    "errors": [
      {
        "row": 15,
        "error": "Invalid address format"
      }
    ]
  }
}
```

## Error Codes

| Code | Description |
|------|-------------|
| `INVALID_REQUEST` | Request validation failed |
| `NOT_FOUND` | Resource not found |
| `GEOCODING_FAILED` | Address geocoding failed |
| `DATABASE_ERROR` | Database operation failed |
| `RATE_LIMIT` | Rate limit exceeded |
| `SERVER_ERROR` | Internal server error |

## Rate Limiting

- Public endpoints: 100 requests per minute
- Geocoding: 50 requests per minute
- Import endpoints: 10 requests per hour

## Caching

- Broker profiles: 5 minutes
- Leaderboards: 1 hour
- Deal listings: 5 minutes
- Market stats: 1 hour

## Webhooks (Future)

### Deal Created
```json
{
  "event": "deal.created",
  "data": {
    "dealId": "uuid",
    "property": "123 Main St",
    "price": 45000000,
    "timestamp": "2024-01-15T10:00:00Z"
  }
}
```

### Broker Updated
```json
{
  "event": "broker.updated",
  "data": {
    "brokerId": "uuid",
    "changes": ["stats", "profile"],
    "timestamp": "2024-01-15T10:00:00Z"
  }
}
```