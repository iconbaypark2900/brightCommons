# Bright Commons - Ethical Digital Store

A vendor-free digital storefront for ethical products focused on sustainability and nonprofit empowerment.

## Mission & Vision

**Mission**: Empower individuals and nonprofits with tools that reduce waste, strengthen communities, and promote sustainable living.

**Vision**: Become a trusted hub for impact-driven digital assets, enabling everyday people and small organizations to act sustainably without corporate lock-in.

## Architecture Overview

- **Frontend**: Next.js storefront with Tailwind CSS
- **Commerce**: Medusa.js headless commerce platform
- **Automation**: n8n for order fulfillment and digital delivery
- **Storage**: Supabase/S3 for digital asset hosting
- **Database**: PostgreSQL with Redis caching

## Project Structure

```
brightCommons/
├── storefront/          # Next.js storefront application
├── commerce/            # Medusa.js commerce backend
├── automation/          # n8n workflows and automation
├── content/             # Content pipeline and digital assets
├── docs/                # Documentation and guides
├── infra/               # Infrastructure and deployment configs
└── docker-compose.yml   # Local development environment
```

## Product Catalog

### 🌱 Sustainability Products
- **Carbon Footprint Trackers** (Excel, Notion)
- **DIY Repair Guides** (clothing, electronics, bikes)
- **Eco-Living Templates** (meal planning, waste tracking, eco-budgeting)

### 🤝 Nonprofit Products
- **Donor Management Templates** (Excel/Notion/Airtable)
- **Grant-Writing Guides** + Checklists (PDF + templates)
- **Volunteer Management Kits** (scheduling, onboarding, tracking)

### 📦 Bundles
- **Impact Starter Pack**: Carbon Tracker + Repair Guide + Donor Template
- **Community Growth Kit**: Grant-Writing Guide + Donor Management Template
- **Green Living Pack**: Meal Planner + Waste Tracker + Eco-Budget

## Business Model

### Revenue Streams
- One-time sales of templates and guides ($10–$80)
- Bundles with higher perceived value ($30–$150)
- Freemium entry model: Free basic toolkit, paid advanced versions
- Optional subscription tier: Updates + exclusive resources ($5–$15/month)

### Pricing Strategy
- **Individuals**: Accessible pricing (affordable downloads)
- **Nonprofits**: Tiered pricing (free for micro-NGOs, low-cost bundles for larger ones)
- **Bundles**: Encourage higher order value without predatory tactics

## Development Guidelines

- **Ethical Focus**: No predatory upsells or dark patterns
- **Accessibility**: WCAG 2.1 AA compliance
- **Performance**: <5s download times
- **Security**: Signed URLs, minimal PII, encryption at rest

## Quick Start

1. **Prerequisites**
   - Node.js 18+
   - Docker & Docker Compose
   - PostgreSQL
   - Redis

2. **Development Setup**
   ```bash
   # Start all services
   docker-compose up -d
   
   # Setup individual services
   cd storefront && npm install && npm run dev
   cd commerce && npm install && npm run dev
   ```

## License

Sustainable-Use-EULA-1.0 - See LICENSE file for details
