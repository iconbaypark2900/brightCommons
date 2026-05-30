import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, Index } from "typeorm";

@Entity("fulfillment_logs")
@Index(["order_id"])
@Index(["customer_email"])
@Index(["manifest_id"])
export class FulfillmentLog {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @Column({ type: "varchar" })
  order_id: string;

  @Column({ type: "varchar" })
  customer_email: string;

  @Column({ type: "varchar" })
  manifest_id: string;

  @Column({ type: "varchar", nullable: true })
  license_key: string;

  @Column({ type: "jsonb" })
  links: {
    download_urls: Array<{
      asset_name: string;
      signed_url: string;
      expires_at: string;
    }>;
    access_portal_url?: string;
    license_document_url?: string;
  };

  @Column({ type: "varchar" })
  version: string;

  @Column({ type: "varchar" })
  checksum: string;

  @Column({ type: "varchar", nullable: true })
  delivery_method: string;

  @Column({ type: "timestamp", nullable: true })
  delivered_at: Date;

  @Column({ type: "timestamp", nullable: true })
  expires_at: Date;

  @Column({ type: "boolean", default: false })
  is_regenerated: boolean;

  @Column({ type: "varchar", nullable: true })
  regeneration_reason: string;

  @Column({ type: "jsonb", nullable: true })
  metadata: {
    ip_address?: string;
    user_agent?: string;
    download_count?: number;
    last_accessed?: string;
  };

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;
}
