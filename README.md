# AI Solutions Marketing Site

A production-ready Next.js marketing website for AI Solutions for Development & Marketing, built with modern technologies and deployed on Azure Container Apps.

## 🚀 Features

- **Modern Stack**: Next.js 15, TypeScript, Tailwind CSS v4, shadcn/ui
- **Responsive Design**: Mobile-first, accessible, Gibson-style layout
- **Dark Mode**: Automatic theme switching with system preference detection
- **Blog System**: MDX-powered blog with syntax highlighting
- **SEO Optimized**: Meta tags, Open Graph, sitemap, robots.txt
- **Performance**: Image optimization, caching, security headers
- **Production Ready**: Docker containerization, Azure deployment
- **CI/CD**: GitHub Actions with automated testing and deployment
- **Security**: Content Security Policy, security headers, vulnerability scanning
- **Monitoring**: Health checks, logging, analytics ready

## 🛠️ Tech Stack

### Frontend
- **Next.js 15** - React framework with App Router
- **TypeScript** - Type safety
- **Tailwind CSS v4** - Utility-first CSS framework
- **shadcn/ui** - Modern component library
- **Framer Motion** - Animation library
- **next-themes** - Dark mode support

### Content & Styling
- **MDX** - Markdown with JSX for blog posts
- **Lucide React** - Icon library
- **class-variance-authority** - Component variant handling

### Development & Quality
- **ESLint** - Code linting
- **Prettier** - Code formatting
- **Playwright** - End-to-end testing
- **TypeScript** - Static type checking

### Deployment & Infrastructure
- **Docker** - Containerization
- **Azure Container Apps** - Serverless containers
- **Azure Container Registry** - Container image storage
- **GitHub Actions** - CI/CD pipeline

## 📦 Quick Start

### Prerequisites

- Node.js 18+ (recommended 20+)
- pnpm (recommended) or npm
- Git
- Docker (for containerization)
- Azure CLI (for deployment)

### Local Development

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd omni
   ```

2. **Install dependencies**
   ```bash
   # Using pnpm (recommended)
   pnpm install
   
   # Or using npm
   npm install
   ```

3. **Start development server**
   ```bash
   pnpm dev
   # or
   npm run dev
   ```

4. **Open in browser**
   ```
   http://localhost:3000
   ```

### Available Scripts

```bash
# Development
pnpm dev          # Start development server
pnpm build        # Build for production
pnpm start        # Start production server
pnpm lint         # Run ESLint
pnpm type-check   # Run TypeScript checks

# Testing
pnpm test         # Run Playwright tests
pnpm test:ui      # Run tests with UI mode
pnpm test:debug   # Debug tests

# Formatting
pnpm format       # Format code with Prettier
pnpm format:check # Check formatting
```

## 🐳 Docker Development

### Build Docker Image

```bash
# Build the image
docker build -t ai-solutions-marketing .

# Run the container
docker run -p 3000:3000 ai-solutions-marketing

# Run with environment variables
docker run -p 3000:3000 \
  -e NODE_ENV=production \
  -e NEXT_TELEMETRY_DISABLED=1 \
  ai-solutions-marketing
```

### Docker Compose (Optional)

Create a `docker-compose.yml` for local development:

```yaml
version: '3.8'
services:
  app:
    build: .
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=production
      - NEXT_TELEMETRY_DISABLED=1
```

## ☁️ Azure Deployment

### Prerequisites

1. **Azure Account**: Active Azure subscription
2. **Azure CLI**: Installed and logged in
3. **Permissions**: Contributor role on the subscription
4. **GitHub Repository**: Code hosted on GitHub

### Option 1: Automated Provisioning (Recommended)

Use the provided provisioning script to set up all Azure resources:

```bash
# Install tsx globally (if not already installed)
npm install -g tsx

# Run the provisioning script
tsx bin/provision-client.ts --subscription-id "your-subscription-id"

# With custom options
tsx bin/provision-client.ts \
  --subscription-id "your-subscription-id" \
  --location "westus2" \
  --custom-domain "yourdomain.com" \
  --managed-cert
```

The script will create:
- Resource Group
- Azure Container Registry (ACR)
- Log Analytics Workspace
- Container Apps Environment
- Container App with autoscaling
- Custom domain and managed certificate (optional)

### Option 2: Manual Setup

#### Step 1: Create Resource Group

```bash
az group create \
  --name "rg-ai-solutions-marketing" \
  --location "eastus"
```

#### Step 2: Create Container Registry

```bash
az acr create \
  --resource-group "rg-ai-solutions-marketing" \
  --name "craisolutionsmarketing" \
  --sku Standard \
  --admin-enabled true
```

#### Step 3: Create Log Analytics Workspace

```bash
az monitor log-analytics workspace create \
  --resource-group "rg-ai-solutions-marketing" \
  --workspace-name "law-ai-solutions-marketing"
```

#### Step 4: Create Container Apps Environment

```bash
# Get workspace ID and key
WORKSPACE_ID=$(az monitor log-analytics workspace show \
  --resource-group "rg-ai-solutions-marketing" \
  --workspace-name "law-ai-solutions-marketing" \
  --query customerId --output tsv)

WORKSPACE_KEY=$(az monitor log-analytics workspace get-shared-keys \
  --resource-group "rg-ai-solutions-marketing" \
  --workspace-name "law-ai-solutions-marketing" \
  --query primarySharedKey --output tsv)

# Create environment
az containerapp env create \
  --name "cae-ai-solutions-marketing" \
  --resource-group "rg-ai-solutions-marketing" \
  --logs-workspace-id $WORKSPACE_ID \
  --logs-workspace-key $WORKSPACE_KEY
```

#### Step 5: Create Container App

```bash
az containerapp create \
  --name "ca-ai-solutions-marketing" \
  --resource-group "rg-ai-solutions-marketing" \
  --environment "cae-ai-solutions-marketing" \
  --image "mcr.microsoft.com/azuredocs/containerapps-helloworld:latest" \
  --target-port 3000 \
  --ingress external \
  --min-replicas 1 \
  --max-replicas 10
```

### Step 3: Configure GitHub Secrets

Add these secrets to your GitHub repository (Settings → Secrets and variables → Actions):

```
AZURE_CREDENTIALS={"clientId":"xxx","clientSecret":"xxx","subscriptionId":"xxx","tenantId":"xxx"}
AZURE_CONTAINER_REGISTRY=craisolutionsmarketing.azurecr.io
AZURE_REGISTRY_USERNAME=craisolutionsmarketing
AZURE_REGISTRY_PASSWORD=<from-acr-credentials>
AZURE_RESOURCE_GROUP=rg-ai-solutions-marketing
AZURE_CONTAINER_APP_NAME=ca-ai-solutions-marketing
AZURE_CONTAINER_APP_ENVIRONMENT=cae-ai-solutions-marketing
```

To get Azure credentials:

```bash
az ad sp create-for-rbac \
  --name "github-actions-ai-solutions" \
  --role contributor \
  --scopes /subscriptions/<subscription-id> \
  --sdk-auth
```

### Step 4: Deploy

Push your code to the `main` branch to trigger automatic deployment:

```bash
git add .
git commit -m "Deploy to Azure"
git push origin main
```

## 🔧 Configuration

### Environment Variables

Create a `.env.local` file for local development:

```bash
# Optional environment variables
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
NEXT_PUBLIC_ANALYTICS_ID=your-analytics-id

# Production only
NODE_ENV=production
NEXT_TELEMETRY_DISABLED=1
```

### Custom Domain Setup

1. **Add domain to Container App**:
   ```bash
   az containerapp hostname add \
     --hostname "yourdomain.com" \
     --name "ca-ai-solutions-marketing" \
     --resource-group "rg-ai-solutions-marketing"
   ```

2. **Enable managed certificate**:
   ```bash
   az containerapp ssl upload \
     --hostname "yourdomain.com" \
     --name "ca-ai-solutions-marketing" \
     --resource-group "rg-ai-solutions-marketing" \
     --certificate-type Managed
   ```

3. **Configure DNS**: Point your domain to the Container App FQDN

## 🧪 Testing

### Unit & Integration Tests

```bash
# Run all tests
pnpm test

# Run tests in UI mode
pnpm test:ui

# Run tests with debugging
pnpm test:debug

# Run specific test file
pnpm test tests/smoke.spec.ts
```

### Manual Testing Checklist

- [ ] Homepage loads correctly
- [ ] Navigation works
- [ ] Theme toggle functions
- [ ] Search input accepts input
- [ ] Service cards display
- [ ] Blog page loads
- [ ] Blog posts are accessible
- [ ] Health endpoint returns 200
- [ ] Mobile responsiveness
- [ ] Dark/light mode switching

## 📊 Monitoring & Analytics

### Health Checks

The application includes a health endpoint at `/healthz` that returns:

```json
{
  "status": "healthy",
  "timestamp": "2024-01-15T10:30:00.000Z",
  "uptime": 3600,
  "version": "1.0.0"
}
```

### Logging

Container Apps automatically collect:
- Application logs (console.log, console.error)
- Request logs
- Performance metrics
- Error tracking

Access logs via Azure CLI:
```bash
az containerapp logs show \
  --name "ca-ai-solutions-marketing" \
  --resource-group "rg-ai-solutions-marketing" \
  --follow
```

### Analytics Integration

The site is prepared for analytics integration. Add your analytics provider:

1. **Google Analytics**: Set `NEXT_PUBLIC_GA_ID`
2. **Custom Analytics**: Use the `useAnalytics` hook in `src/hooks/use-analytics.ts`

## 🔐 Security

### Security Headers

The application includes comprehensive security headers:
- `X-Frame-Options: DENY`
- `X-Content-Type-Options: nosniff`
- `Referrer-Policy: origin-when-cross-origin`
- `X-XSS-Protection: 1; mode=block`
- Content Security Policy (CSP)

### Container Security

- Multi-stage Docker build
- Non-root user execution
- Minimal base image (Node Alpine)
- Regular security scanning with Trivy

### Dependency Security

- Automated dependency updates
- Security vulnerability scanning
- Regular security audits

## 🚀 Performance Optimization

### Built-in Optimizations

- **Next.js Image Optimization**: Automatic image resizing and format selection
- **Static Generation**: Pre-rendered pages for better performance
- **Code Splitting**: Automatic code splitting for optimal bundle sizes
- **Caching**: Comprehensive caching strategy
- **Compression**: Gzip compression enabled

### Container Apps Scaling

- **Auto-scaling**: 1-10 replicas based on demand
- **CPU-based scaling**: Scales based on CPU utilization
- **HTTP-based scaling**: Scales based on concurrent requests
- **Zero-downtime deployment**: Rolling updates

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Make your changes
4. Run tests (`pnpm test`)
5. Commit your changes (`git commit -m 'Add amazing feature'`)
6. Push to the branch (`git push origin feature/amazing-feature`)
7. Open a Pull Request

### Development Guidelines

- Follow TypeScript strict mode
- Use Prettier for code formatting
- Write tests for new features
- Update documentation as needed
- Follow semantic commit messages

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Troubleshooting

### Common Issues

**Build fails with dependency errors**:
```bash
# Clear node_modules and reinstall
rm -rf node_modules pnpm-lock.yaml
pnpm install
```

**Docker build fails**:
```bash
# Clear Docker cache
docker system prune -af
docker build --no-cache -t ai-solutions-marketing .
```

**Azure deployment fails**:
```bash
# Check Container App logs
az containerapp logs show \
  --name "ca-ai-solutions-marketing" \
  --resource-group "rg-ai-solutions-marketing" \
  --tail 50
```

**Theme not working**:
- Check if `next-themes` is properly installed
- Verify ThemeProvider is in the layout
- Check for hydration mismatches

### Getting Help

- 📖 [Next.js Documentation](https://nextjs.org/docs)
- 🐳 [Azure Container Apps Documentation](https://docs.microsoft.com/azure/container-apps/)
- 💬 [GitHub Discussions](https://github.com/your-repo/discussions)
- 🐛 [Issue Tracker](https://github.com/your-repo/issues)

## 🔗 Useful Links

- [Azure Container Apps Documentation](https://docs.microsoft.com/azure/container-apps/)
- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [shadcn/ui Documentation](https://ui.shadcn.com/)
- [MDX Documentation](https://mdxjs.com/)
- [Playwright Documentation](https://playwright.dev/)

---

Built with ❤️ using Next.js and deployed on Azure Container Apps
