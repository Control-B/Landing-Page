#!/usr/bin/env tsx

/**
 * Azure Infrastructure Provisioning Script
 * 
 * This script provisions Azure resources for the AI Solutions Marketing site:
 * - Resource Group
 * - Container Registry (ACR)
 * - Container Apps Environment
 * - Log Analytics Workspace
 * - Container App with autoscaling
 * - Custom domain and managed certificate (optional)
 * 
 * Prerequisites:
 * - Azure CLI installed and logged in
 * - Contributor role on the subscription
 * - tsx installed globally: npm install -g tsx
 * 
 * Usage:
 * tsx bin/provision-client.ts --subscription-id <id> --location <location> [options]
 */

import { execSync } from 'child_process';
import { parseArgs } from 'util';

interface ProvisioningConfig {
  subscriptionId: string;
  location: string;
  resourceGroupName: string;
  containerRegistryName: string;
  containerAppName: string;
  containerAppEnvironmentName: string;
  logAnalyticsWorkspaceName: string;
  customDomain?: string;
  enableManagedCertificate?: boolean;
  tags: Record<string, string>;
}

const DEFAULT_CONFIG: Partial<ProvisioningConfig> = {
  location: 'eastus',
  resourceGroupName: 'rg-ai-solutions-marketing',
  containerRegistryName: 'craisolutionsmarketing',
  containerAppName: 'ca-ai-solutions-marketing',
  containerAppEnvironmentName: 'cae-ai-solutions-marketing',
  logAnalyticsWorkspaceName: 'law-ai-solutions-marketing',
  tags: {
    'Environment': 'Production',
    'Project': 'AI Solutions Marketing',
    'Owner': 'Development Team',
    'CostCenter': 'Marketing'
  }
};

class AzureProvisioner {
  private config: ProvisioningConfig;

  constructor(config: ProvisioningConfig) {
    this.config = config;
  }

  private exec(command: string): string {
    console.log(`🔄 Executing: ${command}`);
    try {
      const result = execSync(command, { encoding: 'utf-8', stdio: 'pipe' });
      console.log(`✅ Command completed successfully`);
      return result;
    } catch (error) {
      console.error(`❌ Command failed: ${command}`);
      console.error(error);
      process.exit(1);
    }
  }

  private formatTags(): string {
    return Object.entries(this.config.tags)
      .map(([key, value]) => `${key}="${value}"`)
      .join(' ');
  }

  async provision(): Promise<void> {
    console.log('🚀 Starting Azure infrastructure provisioning...\n');

    // Set subscription
    this.setSubscription();

    // Create resource group
    this.createResourceGroup();

    // Create Log Analytics workspace
    this.createLogAnalyticsWorkspace();

    // Create Container Registry
    this.createContainerRegistry();

    // Create Container Apps Environment
    this.createContainerAppsEnvironment();

    // Create Container App
    this.createContainerApp();

    // Configure custom domain (if specified)
    if (this.config.customDomain) {
      this.configureCustomDomain();
    }

    // Output important information
    this.outputSummary();

    console.log('\n🎉 Infrastructure provisioning completed successfully!');
  }

  private setSubscription(): void {
    console.log('📋 Setting Azure subscription...');
    this.exec(`az account set --subscription "${this.config.subscriptionId}"`);
  }

  private createResourceGroup(): void {
    console.log('🏗️  Creating resource group...');
    this.exec(`az group create \\
      --name "${this.config.resourceGroupName}" \\
      --location "${this.config.location}" \\
      --tags ${this.formatTags()}`);
  }

  private createLogAnalyticsWorkspace(): void {
    console.log('📊 Creating Log Analytics workspace...');
    this.exec(`az monitor log-analytics workspace create \\
      --resource-group "${this.config.resourceGroupName}" \\
      --workspace-name "${this.config.logAnalyticsWorkspaceName}" \\
      --location "${this.config.location}" \\
      --tags ${this.formatTags()}`);
  }

  private createContainerRegistry(): void {
    console.log('🐳 Creating Azure Container Registry...');
    this.exec(`az acr create \\
      --resource-group "${this.config.resourceGroupName}" \\
      --name "${this.config.containerRegistryName}" \\
      --sku Standard \\
      --location "${this.config.location}" \\
      --admin-enabled true \\
      --tags ${this.formatTags()}`);
  }

  private createContainerAppsEnvironment(): void {
    console.log('🌐 Creating Container Apps Environment...');
    
    // Get Log Analytics workspace details
    const workspaceId = this.exec(`az monitor log-analytics workspace show \\
      --resource-group "${this.config.resourceGroupName}" \\
      --workspace-name "${this.config.logAnalyticsWorkspaceName}" \\
      --query customerId \\
      --output tsv`).trim();

    const workspaceKey = this.exec(`az monitor log-analytics workspace get-shared-keys \\
      --resource-group "${this.config.resourceGroupName}" \\
      --workspace-name "${this.config.logAnalyticsWorkspaceName}" \\
      --query primarySharedKey \\
      --output tsv`).trim();

    this.exec(`az containerapp env create \\
      --name "${this.config.containerAppEnvironmentName}" \\
      --resource-group "${this.config.resourceGroupName}" \\
      --location "${this.config.location}" \\
      --logs-workspace-id "${workspaceId}" \\
      --logs-workspace-key "${workspaceKey}" \\
      --tags ${this.formatTags()}`);
  }

  private createContainerApp(): void {
    console.log('📦 Creating Container App...');

    // Create the container app with initial configuration
    this.exec(`az containerapp create \\
      --name "${this.config.containerAppName}" \\
      --resource-group "${this.config.resourceGroupName}" \\
      --environment "${this.config.containerAppEnvironmentName}" \\
      --image "mcr.microsoft.com/azuredocs/containerapps-helloworld:latest" \\
      --target-port 3000 \\
      --ingress external \\
      --min-replicas 1 \\
      --max-replicas 10 \\
      --cpu 0.5 \\
      --memory 1Gi \\
      --tags ${this.formatTags()} \\
      --env-vars \\
        NODE_ENV=production \\
        NEXT_TELEMETRY_DISABLED=1`);

    // Configure autoscaling rules
    this.exec(`az containerapp revision copy \\
      --name "${this.config.containerAppName}" \\
      --resource-group "${this.config.resourceGroupName}" \\
      --scale-rule-name "http-requests" \\
      --scale-rule-type "http" \\
      --scale-rule-http-concurrent-requests 50`);
  }

  private configureCustomDomain(): void {
    if (!this.config.customDomain) return;

    console.log(`🌍 Configuring custom domain: ${this.config.customDomain}`);

    // Add custom domain
    this.exec(`az containerapp hostname add \\
      --hostname "${this.config.customDomain}" \\
      --name "${this.config.containerAppName}" \\
      --resource-group "${this.config.resourceGroupName}"`);

    // Create managed certificate if enabled
    if (this.config.enableManagedCertificate) {
      this.exec(`az containerapp ssl upload \\
        --hostname "${this.config.customDomain}" \\
        --name "${this.config.containerAppName}" \\
        --resource-group "${this.config.resourceGroupName}" \\
        --certificate-type Managed`);
    }
  }

  private outputSummary(): void {
    console.log('\n📋 Infrastructure Summary:');
    console.log('='.repeat(50));

    // Get ACR login server
    const acrLoginServer = this.exec(`az acr show \\
      --name "${this.config.containerRegistryName}" \\
      --resource-group "${this.config.resourceGroupName}" \\
      --query loginServer \\
      --output tsv`).trim();

    // Get ACR credentials
    const acrCredentials = JSON.parse(this.exec(`az acr credential show \\
      --name "${this.config.containerRegistryName}" \\
      --resource-group "${this.config.resourceGroupName}"`));

    // Get Container App URL
    const appUrl = this.exec(`az containerapp show \\
      --name "${this.config.containerAppName}" \\
      --resource-group "${this.config.resourceGroupName}" \\
      --query properties.configuration.ingress.fqdn \\
      --output tsv`).trim();

    console.log(`Resource Group: ${this.config.resourceGroupName}`);
    console.log(`Location: ${this.config.location}`);
    console.log(`Container Registry: ${acrLoginServer}`);
    console.log(`Container App URL: https://${appUrl}`);
    console.log(`Container Apps Environment: ${this.config.containerAppEnvironmentName}`);
    
    console.log('\n🔐 GitHub Secrets to configure:');
    console.log('='.repeat(50));
    console.log(`AZURE_CONTAINER_REGISTRY: ${acrLoginServer}`);
    console.log(`AZURE_REGISTRY_USERNAME: ${acrCredentials.username}`);
    console.log(`AZURE_REGISTRY_PASSWORD: ${acrCredentials.passwords[0].value}`);
    console.log(`AZURE_RESOURCE_GROUP: ${this.config.resourceGroupName}`);
    console.log(`AZURE_CONTAINER_APP_NAME: ${this.config.containerAppName}`);
    console.log(`AZURE_CONTAINER_APP_ENVIRONMENT: ${this.config.containerAppEnvironmentName}`);

    console.log('\n🚀 Next steps:');
    console.log('1. Configure the GitHub secrets above in your repository');
    console.log('2. Push your code to trigger the deployment workflow');
    console.log('3. Monitor the deployment in the Actions tab');
    console.log(`4. Visit your application at: https://${appUrl}`);
    
    if (this.config.customDomain) {
      console.log(`5. Configure DNS for ${this.config.customDomain} to point to ${appUrl}`);
    }
  }
}

// Parse command line arguments
function parseArguments() {
  const { values } = parseArgs({
    args: process.argv.slice(2),
    options: {
      'subscription-id': { type: 'string', short: 's' },
      'location': { type: 'string', short: 'l' },
      'resource-group': { type: 'string', short: 'g' },
      'registry-name': { type: 'string', short: 'r' },
      'app-name': { type: 'string', short: 'a' },
      'custom-domain': { type: 'string', short: 'd' },
      'managed-cert': { type: 'boolean', short: 'm' },
      'help': { type: 'boolean', short: 'h' }
    },
    allowPositionals: true
  });

  if (values.help) {
    console.log(`
Azure Infrastructure Provisioning Script

Usage: tsx bin/provision-client.ts [options]

Options:
  -s, --subscription-id <id>    Azure subscription ID (required)
  -l, --location <location>     Azure region (default: eastus)
  -g, --resource-group <name>   Resource group name
  -r, --registry-name <name>    Container registry name
  -a, --app-name <name>         Container app name
  -d, --custom-domain <domain>  Custom domain name
  -m, --managed-cert            Enable managed certificate
  -h, --help                    Show this help message

Examples:
  tsx bin/provision-client.ts -s "your-subscription-id"
  tsx bin/provision-client.ts -s "your-subscription-id" -l "westus2" -d "example.com" -m
    `);
    process.exit(0);
  }

  if (!values['subscription-id']) {
    console.error('❌ Error: subscription-id is required');
    console.log('Use --help for usage information');
    process.exit(1);
  }

  return {
    subscriptionId: values['subscription-id']!,
    location: values.location || DEFAULT_CONFIG.location!,
    resourceGroupName: values['resource-group'] || DEFAULT_CONFIG.resourceGroupName!,
    containerRegistryName: values['registry-name'] || DEFAULT_CONFIG.containerRegistryName!,
    containerAppName: values['app-name'] || DEFAULT_CONFIG.containerAppName!,
    containerAppEnvironmentName: DEFAULT_CONFIG.containerAppEnvironmentName!,
    logAnalyticsWorkspaceName: DEFAULT_CONFIG.logAnalyticsWorkspaceName!,
    customDomain: values['custom-domain'],
    enableManagedCertificate: values['managed-cert'] || false,
    tags: DEFAULT_CONFIG.tags!
  };
}

// Main execution
async function main() {
  try {
    const config = parseArguments();
    const provisioner = new AzureProvisioner(config);
    await provisioner.provision();
  } catch (error) {
    console.error('❌ Provisioning failed:', error);
    process.exit(1);
  }
}

if (require.main === module) {
  main();
}
