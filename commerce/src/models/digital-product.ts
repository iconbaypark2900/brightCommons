import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, OneToMany } from "typeorm";
import { Product } from "./product";

@Entity("digital_products")
export class DigitalProduct {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @Column({ type: "varchar" })
  product_id: string;

  @OneToMany(() => Product, product => product.id)
  product: Product;

  @Column({ type: "jsonb" })
  metadata: {
    is_digital: boolean;
    download_manifest_id: string;
    license: string;
    version: string;
    assets: Array<{
      name: string;
      path: string;
      sha256: string;
      size: number;
      type: 'pdf' | 'excel' | 'notion' | 'zip';
    }>;
    requirements?: {
      min_excel_version?: string;
      notion_workspace_required?: boolean;
    };
    delivery_method: 'instant' | 'email' | 'portal';
    access_duration?: number; // in days, null for lifetime
  };

  @Column({ type: "varchar", nullable: true })
  license_key_template: string;

  @Column({ type: "boolean", default: true })
  is_active: boolean;

  @Column({ type: "varchar", nullable: true })
  s3_bucket: string;

  @Column({ type: "varchar", nullable: true })
  s3_prefix: string;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;
}
