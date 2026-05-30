#!/usr/bin/env node

const fs = require('fs').promises;
const path = require('path');
const { execSync } = require('child_process');
const chalk = require('chalk');
const ora = require('ora');

// Product configurations
const products = {
  'carbon-tracker': {
    name: 'Carbon Footprint Tracker',
    version: '1.0.3',
    description: 'Comprehensive Excel and Notion templates to track and reduce your environmental impact',
    price: 24.99,
    assets: [
      { type: 'excel', template: 'carbon-tracker-template.xlsx', output: 'Carbon_Footprint_Tracker.xlsx' },
      { type: 'notion', template: 'carbon-tracker-notion.json', output: 'Carbon_Tracker_Notion.json' },
      { type: 'pdf', template: 'carbon-tracker-guide.md', output: 'Carbon_Tracking_Guide.pdf' }
    ]
  },
  'grant-writing-guide': {
    name: 'Grant Writing Mastery Kit',
    version: '1.0.1',
    description: 'Complete guide with templates, checklists, and proven strategies for nonprofit funding',
    price: 49.99,
    assets: [
      { type: 'pdf', template: 'grant-writing-guide.md', output: 'Grant_Writing_Guide.pdf' },
      { type: 'excel', template: 'grant-budget-template.xlsx', output: 'Grant_Budget_Template.xlsx' },
      { type: 'pdf', template: 'proposal-checklist.md', output: 'Proposal_Checklist.pdf' }
    ]
  },
  'repair-guide': {
    name: 'DIY Repair Guide Collection',
    version: '1.0.2',
    description: 'Comprehensive guides for repairing clothing, electronics, and bicycles',
    price: 34.99,
    assets: [
      { type: 'pdf', template: 'clothing-repair-guide.md', output: 'Clothing_Repair_Guide.pdf' },
      { type: 'pdf', template: 'electronics-repair-guide.md', output: 'Electronics_Repair_Guide.pdf' },
      { type: 'pdf', template: 'bike-repair-guide.md', output: 'Bike_Repair_Guide.pdf' }
    ]
  }
};

class ContentGenerator {
  constructor() {
    this.templatesDir = path.join(__dirname, '../templates');
    this.assetsDir = path.join(__dirname, '../assets');
    this.outputDir = path.join(__dirname, '../dist');
  }

  async init() {
    await this.ensureDirectory(this.outputDir);
    console.log(chalk.blue('🚀 Starting content generation pipeline...'));
  }

  async ensureDirectory(dir) {
    try {
      await fs.access(dir);
    } catch {
      await fs.mkdir(dir, { recursive: true });
    }
  }

  async generateProduct(productId, config) {
    const spinner = ora(`Generating ${config.name}...`).start();
    
    try {
      const productDir = path.join(this.outputDir, productId);
      await this.ensureDirectory(productDir);

      const manifest = {
        product_id: productId,
        name: config.name,
        version: config.version,
        description: config.description,
        price: config.price,
        generated_at: new Date().toISOString(),
        assets: []
      };

      for (const asset of config.assets) {
        const assetPath = await this.generateAsset(productId, asset, productDir);
        manifest.assets.push({
          name: asset.output,
          path: assetPath,
          type: asset.type,
          size: (await fs.stat(assetPath)).size
        });
      }

      // Save manifest
      const manifestPath = path.join(productDir, 'manifest.json');
      await fs.writeFile(manifestPath, JSON.stringify(manifest, null, 2));

      spinner.succeed(`✅ Generated ${config.name} with ${config.assets.length} assets`);
      return manifest;
    } catch (error) {
      spinner.fail(`❌ Failed to generate ${config.name}: ${error.message}`);
      throw error;
    }
  }

  async generateAsset(productId, asset, productDir) {
    const templatePath = path.join(this.templatesDir, asset.template);
    const outputPath = path.join(productDir, asset.output);

    switch (asset.type) {
      case 'pdf':
        return await this.generatePDF(templatePath, outputPath);
      case 'excel':
        return await this.generateExcel(templatePath, outputPath);
      case 'notion':
        return await this.generateNotion(templatePath, outputPath);
      default:
        throw new Error(`Unknown asset type: ${asset.type}`);
    }
  }

  async generatePDF(templatePath, outputPath) {
    // Convert markdown to PDF using pandoc
    const command = `pandoc "${templatePath}" -o "${outputPath}" --pdf-engine=wkhtmltopdf --css=../styles/pdf.css`;
    execSync(command, { stdio: 'pipe' });
    return outputPath;
  }

  async generateExcel(templatePath, outputPath) {
    // Copy Excel template and customize if needed
    await fs.copyFile(templatePath, outputPath);
    return outputPath;
  }

  async generateNotion(templatePath, outputPath) {
    // Process Notion template
    const template = JSON.parse(await fs.readFile(templatePath, 'utf8'));
    await fs.writeFile(outputPath, JSON.stringify(template, null, 2));
    return outputPath;
  }

  async generateAll() {
    const manifests = [];
    
    for (const [productId, config] of Object.entries(products)) {
      try {
        const manifest = await this.generateProduct(productId, config);
        manifests.push(manifest);
      } catch (error) {
        console.error(chalk.red(`Failed to generate ${productId}:`, error.message));
      }
    }

    // Generate master manifest
    const masterManifest = {
      generated_at: new Date().toISOString(),
      products: manifests
    };

    const masterManifestPath = path.join(this.outputDir, 'master-manifest.json');
    await fs.writeFile(masterManifestPath, JSON.stringify(masterManifest, null, 2));

    console.log(chalk.green(`\n🎉 Content generation complete! Generated ${manifests.length} products.`));
    console.log(chalk.blue(`📁 Output directory: ${this.outputDir}`));
    console.log(chalk.blue(`📋 Master manifest: ${masterManifestPath}`));
  }
}

// CLI execution
if (require.main === module) {
  const generator = new ContentGenerator();
  generator.init().then(() => generator.generateAll()).catch(console.error);
}

module.exports = ContentGenerator;
