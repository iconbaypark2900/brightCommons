# Bright Commons Setup Guide

This guide will help you set up the Bright Commons ethical digital store for local development.

## Prerequisites

- Node.js 18+ 
- Docker & Docker Compose
- Git

## Quick Start

1. **Clone and Setup**
   ```bash
   git clone <repository-url>
   cd brightCommons
   cp env.example .env
   ```

2. **Configure Environment**
   Edit `.env` with your configuration:
   ```bash
   # Database
   DATABASE_URL=postgres://postgres:postgres@localhost:5432/brightcommons
   REDIS_URL=redis://localhost:6379
   
   # Stripe (get from https://stripe.com)
   STRIPE_API_KEY=sk_test_your_stripe_secret_key
   STRIPE_PUBLISHABLE_KEY=pk_test_your_stripe_publishable_key
   
   # S3 Storage (MinIO for local development)
   S3_ENDPOINT=http://localhost:9000
   S3_BUCKET=brightcommons-assets
   S3_ACCESS_KEY_ID=minioadmin
   S3_SECRET_ACCESS_KEY=minioadmin
   ```

3. **Start Services**
   ```bash
   docker-compose up -d
   ```

4. **Setup Commerce Backend**
   ```bash
   cd commerce
   npm install
   npm run migrate
   npm run seed
   npm run dev
   ```

5. **Setup Storefront**
   ```bash
   cd storefront
   npm install
   npm run dev
   ```

6. **Setup n8n Automation**
   ```bash
   cd automation
   npm install
   npm run import  # Import workflows
   npm run dev
   ```

## Services Overview

### Commerce Backend (Port 9000)
- Medusa.js headless commerce
- Product management
- Order processing
- Digital fulfillment

### Storefront (Port 3000)
- Next.js React application
- Product catalog
- Shopping cart
- Checkout process

### n8n Automation (Port 5678)
- Order fulfillment workflows
- Email automation
- Content generation
- Maintenance tasks

### Database (Port 5432)
- PostgreSQL for main data
- Redis for caching

### Storage (Port 9000/9001)
- MinIO S3-compatible storage
- Digital asset hosting
- File management

## Development Workflow

### Adding New Products

1. **Create Content**
   ```bash
   cd content
   # Add templates in templates/
   npm run generate
   ```

2. **Upload Assets**
   ```bash
   npm run upload
   ```

3. **Add to Commerce**
   - Use Medusa admin panel
   - Configure digital product metadata
   - Set pricing and availability

### Testing Digital Delivery

1. **Create Test Order**
   - Add digital product to cart
   - Complete checkout with test card
   - Verify order appears in admin

2. **Check Fulfillment**
   - n8n workflow should trigger automatically
   - Check fulfillment logs in database
   - Verify email delivery

3. **Test Downloads**
   - Click download links in email
   - Verify files are accessible
   - Check expiration times

## Content Pipeline

### Structure
```
content/
├── templates/          # Source templates
├── assets/            # Generated assets
├── scripts/           # Build scripts
└── dist/              # Final output
```

### Adding New Content Types

1. **Create Template**
   - Add markdown/Excel/JSON template
   - Include metadata and structure

2. **Update Generator**
   - Add new asset type to `generate-assets.js`
   - Implement generation logic

3. **Test Generation**
   ```bash
   npm run generate
   npm run validate
   ```

## Database Schema

### Key Tables

- `digital_products`: Digital product metadata
- `fulfillment_logs`: Download tracking
- `products`: Medusa product catalog
- `orders`: Order management
- `customers`: Customer data

### Digital Product Metadata
```json
{
  "is_digital": true,
  "download_manifest_id": "impact-carbon-tracker-v1",
  "license": "Sustainable-Use-EULA-1.0",
  "version": "1.0.3",
  "assets": [
    {
      "name": "Carbon_Tracker.xlsx",
      "path": "digital/impact/carbon/v1/Carbon_Tracker.xlsx",
      "sha256": "...",
      "type": "excel"
    }
  ]
}
```

## Security Considerations

### Production Checklist

- [ ] Change default passwords
- [ ] Use strong JWT secrets
- [ ] Enable HTTPS
- [ ] Configure proper CORS
- [ ] Set up monitoring
- [ ] Enable backups
- [ ] Use environment variables for secrets

### Digital Asset Security

- Signed URLs with expiration
- License key validation
- Download tracking
- PII protection
- Watermarking (optional)

## Troubleshooting

### Common Issues

1. **Database Connection Failed**
   - Check PostgreSQL is running
   - Verify connection string
   - Check firewall settings

2. **S3 Upload Failed**
   - Verify MinIO is running
   - Check credentials
   - Verify bucket exists

3. **n8n Workflows Not Triggering**
   - Check webhook URLs
   - Verify authentication
   - Check workflow status

4. **Email Not Sending**
   - Verify SMTP settings
   - Check email service status
   - Verify templates

### Logs

- **Commerce**: `commerce/logs/`
- **Storefront**: Browser console
- **n8n**: n8n interface logs
- **Docker**: `docker-compose logs`

## Production Deployment

### Infrastructure Requirements

- VPS with 2GB+ RAM
- PostgreSQL database
- Redis cache
- S3-compatible storage
- SSL certificate

### Deployment Steps

1. **Server Setup**
   - Install Docker
   - Configure firewall
   - Set up monitoring

2. **Application Deployment**
   - Build production images
   - Deploy with Docker Compose
   - Configure reverse proxy

3. **Domain & SSL**
   - Point domain to server
   - Install SSL certificate
   - Update DNS records

4. **Monitoring**
   - Set up health checks
   - Configure alerts
   - Monitor performance

## Support

For issues and questions:

- Check this documentation
- Review logs for errors
- Contact support@brightcommons.com
- Join our community forum

---

*Happy building! 🌱*
