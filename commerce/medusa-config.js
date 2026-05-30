const { MedusaConfig } = require("@medusajs/medusa");

const config = {
  projectConfig: {
    redis_url: process.env.REDIS_URL || "redis://localhost:6379",
    database_url: process.env.DATABASE_URL || "postgres://postgres:postgres@localhost:5432/brightcommons",
    database_type: "postgres",
    database_database: "brightcommons",
    database_extra: process.env.NODE_ENV === "production" ? { ssl: { rejectUnauthorized: false } } : {},
    jwt_secret: process.env.JWT_SECRET || "supersecret",
    cookie_secret: process.env.COOKIE_SECRET || "supersecret",
    store_cors: process.env.STORE_CORS || "http://localhost:8000,http://localhost:3000",
    admin_cors: process.env.ADMIN_CORS || "http://localhost:7001,http://localhost:3000",
  },
  plugins: [
    {
      resolve: `medusa-fulfillment-manual`,
      options: {
        // Manual fulfillment options
      },
    },
    {
      resolve: `medusa-payment-stripe`,
      options: {
        api_key: process.env.STRIPE_API_KEY,
        webhook_secret: process.env.STRIPE_WEBHOOK_SECRET,
      },
    },
    {
      resolve: `medusa-plugin-s3`,
      options: {
        s3_url: process.env.S3_ENDPOINT,
        bucket: process.env.S3_BUCKET,
        region: process.env.S3_REGION || "us-east-1",
        access_key_id: process.env.S3_ACCESS_KEY_ID,
        secret_access_key: process.env.S3_SECRET_ACCESS_KEY,
      },
    },
    {
      resolve: `medusa-plugin-sendgrid`,
      options: {
        api_key: process.env.SENDGRID_API_KEY,
        from: process.env.EMAIL_FROM || "noreply@brightcommons.com",
        template_id: process.env.SENDGRID_TEMPLATE_ID,
      },
    },
  ],
  modules: [
    {
      resolve: "@medusajs/file",
      options: {
        providers: [
          {
            resolve: "@medusajs/file-local",
            options: {
              upload_dir: "uploads",
            },
          },
        ],
      },
    },
  ],
};

module.exports = config;
