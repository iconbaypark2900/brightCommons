import { MedusaService } from "@medusajs/medusa";
import { DigitalProduct } from "../models/digital-product";
import { FulfillmentLog } from "../models/fulfillment-log";
import { S3Service } from "./s3";
import { EmailService } from "./email";
import crypto from "crypto";

export class DigitalFulfillmentService extends MedusaService {
  protected s3Service: S3Service;
  protected emailService: EmailService;

  constructor(container) {
    super(container);
    this.s3Service = container.s3Service;
    this.emailService = container.emailService;
  }

  async fulfillDigitalOrder(orderId: string, items: any[]) {
    try {
      // Get order details
      const order = await this.orderService.retrieve(orderId);
      
      // Process each digital item
      for (const item of items) {
        if (item.type === 'digital') {
          await this.processDigitalItem(order, item);
        }
      }

      // Send delivery email
      await this.sendDeliveryEmail(order, items);

      return { success: true, orderId };
    } catch (error) {
      this.logger.error("Digital fulfillment failed:", error);
      throw error;
    }
  }

  private async processDigitalItem(order: any, item: any) {
    // Get digital product metadata
    const digitalProduct = await this.getDigitalProduct(item.product_id);
    
    if (!digitalProduct) {
      throw new Error(`Digital product not found: ${item.product_id}`);
    }

    // Generate license key
    const licenseKey = this.generateLicenseKey(digitalProduct.license_key_template, order.id);

    // Create signed download URLs
    const downloadLinks = await this.createDownloadLinks(digitalProduct, order.id);

    // Log fulfillment
    await this.logFulfillment({
      order_id: order.id,
      customer_email: order.customer.email,
      manifest_id: digitalProduct.metadata.download_manifest_id,
      license_key: licenseKey,
      links: downloadLinks,
      version: digitalProduct.metadata.version,
      checksum: this.generateChecksum(digitalProduct),
      delivery_method: digitalProduct.metadata.delivery_method,
      delivered_at: new Date(),
      expires_at: this.calculateExpiry(digitalProduct.metadata.access_duration)
    });
  }

  private async getDigitalProduct(productId: string): Promise<DigitalProduct | null> {
    const digitalProductRepo = this.manager.getRepository(DigitalProduct);
    return await digitalProductRepo.findOne({ 
      where: { product_id: productId, is_active: true } 
    });
  }

  private generateLicenseKey(template: string, orderId: string): string {
    if (!template) {
      return `BC-${orderId}-${Date.now()}`;
    }
    
    return template
      .replace('{ORDER_ID}', orderId)
      .replace('{TIMESTAMP}', Date.now().toString())
      .replace('{RANDOM}', crypto.randomBytes(4).toString('hex').toUpperCase());
  }

  private async createDownloadLinks(digitalProduct: DigitalProduct, orderId: string) {
    const links = {
      download_urls: [],
      access_portal_url: null,
      license_document_url: null
    };

    // Generate signed URLs for each asset
    for (const asset of digitalProduct.metadata.assets) {
      const signedUrl = await this.s3Service.getSignedUrl(
        `${digitalProduct.s3_prefix}/${asset.path}`,
        {
          expires: 3600, // 1 hour
          responseContentDisposition: `attachment; filename="${asset.name}"`
        }
      );

      links.download_urls.push({
        asset_name: asset.name,
        signed_url: signedUrl,
        expires_at: new Date(Date.now() + 3600000).toISOString()
      });
    }

    // Generate access portal URL if needed
    if (digitalProduct.metadata.delivery_method === 'portal') {
      links.access_portal_url = await this.generateAccessPortalUrl(orderId);
    }

    // Generate license document URL
    links.license_document_url = await this.generateLicenseDocumentUrl(digitalProduct, orderId);

    return links;
  }

  private async logFulfillment(data: Partial<FulfillmentLog>) {
    const fulfillmentLogRepo = this.manager.getRepository(FulfillmentLog);
    await fulfillmentLogRepo.save(data);
  }

  private generateChecksum(digitalProduct: DigitalProduct): string {
    const data = JSON.stringify({
      product_id: digitalProduct.product_id,
      version: digitalProduct.metadata.version,
      assets: digitalProduct.metadata.assets.map(a => ({ name: a.name, sha256: a.sha256 }))
    });
    
    return crypto.createHash('sha256').update(data).digest('hex');
  }

  private calculateExpiry(accessDuration?: number): Date | null {
    if (!accessDuration) return null;
    return new Date(Date.now() + (accessDuration * 24 * 60 * 60 * 1000));
  }

  private async generateAccessPortalUrl(orderId: string): Promise<string> {
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000';
    const token = crypto.randomBytes(32).toString('hex');
    
    // Store token in database for validation
    // Implementation depends on your token storage strategy
    
    return `${baseUrl}/downloads/${orderId}?token=${token}`;
  }

  private async generateLicenseDocumentUrl(digitalProduct: DigitalProduct, orderId: string): Promise<string> {
    // Generate a license document with order details
    const licenseData = {
      order_id: orderId,
      product_name: digitalProduct.metadata.download_manifest_id,
      version: digitalProduct.metadata.version,
      license: digitalProduct.metadata.license,
      issued_at: new Date().toISOString(),
      customer_email: 'REDACTED' // Don't include PII in license document
    };

    // Store license document in S3 and return signed URL
    const licenseKey = `licenses/${orderId}/${digitalProduct.metadata.download_manifest_id}-license.json`;
    await this.s3Service.upload(licenseKey, JSON.stringify(licenseData, null, 2));
    
    return await this.s3Service.getSignedUrl(licenseKey, { expires: 86400 }); // 24 hours
  }

  private async sendDeliveryEmail(order: any, items: any[]) {
    const digitalItems = items.filter(item => item.type === 'digital');
    
    if (digitalItems.length === 0) return;

    const emailData = {
      to: order.customer.email,
      template: 'digital-delivery',
      data: {
        customer_name: order.customer.first_name,
        order_id: order.id,
        items: digitalItems,
        download_links: await this.getDownloadLinksForOrder(order.id)
      }
    };

    await this.emailService.send(emailData);
  }

  private async getDownloadLinksForOrder(orderId: string) {
    const fulfillmentLogRepo = this.manager.getRepository(FulfillmentLog);
    const logs = await fulfillmentLogRepo.find({ 
      where: { order_id: orderId } 
    });

    return logs.map(log => log.links);
  }

  async regenerateDownloadLinks(orderId: string, reason: string) {
    const fulfillmentLogRepo = this.manager.getRepository(FulfillmentLog);
    const logs = await fulfillmentLogRepo.find({ 
      where: { order_id: orderId } 
    });

    for (const log of logs) {
      // Regenerate signed URLs
      const newLinks = await this.createDownloadLinks(
        await this.getDigitalProduct(log.manifest_id),
        orderId
      );

      // Update log
      await fulfillmentLogRepo.update(log.id, {
        links: newLinks,
        is_regenerated: true,
        regeneration_reason: reason,
        updated_at: new Date()
      });
    }

    return { success: true, regenerated: logs.length };
  }
}
