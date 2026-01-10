# Deployment Tracker

A React application for monitoring software deployments across different environments. This project demonstrates CI/CD pipeline automation with GitHub Actions.

## About

This is a frontend-only React application that gets built into static files for deployment. Created for learning and demonstrating modern CI/CD pipeline automation using GitHub Actions.

## Features

- Track deployments across Production, Staging, Development environments
- Monitor environment health and success rates
- View deployment metrics and statistics
- Filter deployments by environment
- Real-time status updates

## Application Type

- **Frontend Only**: No backend or server-side code
- **React App**: Interactive components with state management during development
- **Static Deployment**: Built into static HTML/CSS/JS files served by NGINX

## Tech Stack

- **Frontend**: React 18.2.0
- **CI/CD**: GitHub Actions (Azure DevOps Pipelines as alternative)
- **Deployment**: Azure VM with NGINX

## Prerequisites

Before you begin, ensure you have:

- **Node.js** (v18.x or higher) and npm installed
- **GitHub** account with access to the repository
- **Azure VM** running Ubuntu (or any Linux distribution)
- **Git** for version control
- Basic knowledge of GitHub Actions and SSH

## Local Development Setup

### 1. Clone the Repository

```bash
git clone <your-repository-url>
cd azure-devops-deployment-tracker
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Run Development Server

```bash
npm start
```

The application will open at `http://localhost:3000`

### 4. Build for Production

```bash
npm run build
```

This creates an optimized production build in the `build/` folder.

## Azure VM Setup

### 1. Provision Azure VM

```bash
# Create resource group
az group create --name deployment-tracker-rg --location eastus

# Create Ubuntu VM
az vm create \
  --resource-group deployment-tracker-rg \
  --name deployment-tracker-vm \
  --image Ubuntu2204 \
  --size Standard_B2s \
  --admin-username azureuser \
  --generate-ssh-keys \
  --public-ip-sku Standard
```

### 2. Configure Inbound Security Rules

```bash
# Allow HTTP traffic
az vm open-port --port 80 --resource-group deployment-tracker-rg --name deployment-tracker-vm

# Allow HTTPS traffic (optional)
az vm open-port --port 443 --resource-group deployment-tracker-rg --name deployment-tracker-vm --priority 1010
```

### 3. SSH into VM and Install Dependencies

```bash
# SSH into your VM
ssh azureuser@<your-vm-public-ip>

# Update package list
sudo apt update && sudo apt upgrade -y

# Install NGINX
sudo apt install nginx -y

# Install Node.js (optional, for future use)
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install -y nodejs

# Verify installations
nginx -v
node -v
npm -v
```

### 4. Configure NGINX

```bash
# Remove default NGINX page
sudo rm /var/www/html/index.nginx-debian.html

# Create deployment directory
sudo mkdir -p /usr/share/nginx/html

# Set permissions
sudo chown -R www-data:www-data /usr/share/nginx/html
sudo chmod -R 755 /usr/share/nginx/html

# Start and enable NGINX
sudo systemctl start nginx
sudo systemctl enable nginx
```

## GitHub Actions Setup

### Prerequisites for GitHub Actions

- Your repository hosted on GitHub
- Azure VM set up as described in the Azure VM Setup section
- SSH key pair for connecting to your VM

### 1. Generate SSH Key Pair (if not already done)

```bash
# Generate SSH key pair
ssh-keygen -t rsa -b 4096 -C "your-email@example.com" -f ~/.ssh/azure-vm-key -N ""

# Copy public key to VM
ssh-copy-id -i ~/.ssh/azure-vm-key.pub azureuser@<your-vm-public-ip>

# Or manually add to VM's ~/.ssh/authorized_keys
```

### 2. Add Secrets to GitHub Repository

1. Go to your GitHub repository
2. Navigate to **Settings** → **Secrets and variables** → **Actions**
3. Add the following secrets:
   - `AZURE_VM_HOST`: Your VM's public IP address
   - `AZURE_VM_USERNAME`: `azureuser` (or your VM username)
   - `AZURE_VM_SSH_KEY`: The contents of your private SSH key file (`~/.ssh/azure-vm-key`)

### 3. Push the Workflow File

The `.github/workflows/ci-cd.yml` file is already created. Commit and push it to your repository.

### 4. Workflow Details

The GitHub Actions workflow includes:

- **Build Job**:
  - Installs Node.js 18.x
  - Runs `npm install`
  - Runs automated tests with coverage
  - Runs `npm run build`
  - Deploys to Azure VM via SSH (only on push to `main` branch)
  - Restarts NGINX

## Alternative: Azure DevOps Pipeline Setup

If you prefer to use Azure DevOps Pipelines instead of GitHub Actions, you can use the provided pipeline file (`azure-pipelines.yml`).

### Prerequisites for Azure DevOps

- Azure DevOps account with a project
- Azure VM set up as described in the Azure VM Setup section
- SSH key pair for connecting to your VM

### 1. Create Azure DevOps Project

1. Go to [Azure DevOps](https://dev.azure.com)
2. Create a new project
3. Navigate to **Repos** and import your Git repository

### 2. Configure SSH Service Connection

1. Go to **Project Settings** → **Service connections**
2. Click **New service connection** → **SSH**
3. Enter your VM details:
   - **Host name**: Your VM's public IP
   - **Port**: 22
   - **Username**: azureuser
   - **Password or Private Key**: Your SSH private key
   - **Service connection name**: `AzureVM-SSH`
4. Click **Verify and save**

### 3. Create Pipeline

1. Go to **Pipelines** → **Create Pipeline**
2. Select **Azure Repos Git** (or your repository source)
3. Select your repository
4. Choose **Existing Azure Pipelines YAML file**
5. Select `/azure-pipelines.yml`
6. Click **Run**

### 4. Pipeline Configuration Details

The pipeline (`azure-pipelines.yml`) includes:

- **Build Stage**:
  - Installs Node.js 18.x
  - Runs `npm install`
  - Runs `npm run build`
  - Archives build artifacts

- **Deploy Stage**:
  - Downloads build artifacts
  - Creates backup of current deployment
  - Copies files to VM via SSH
  - Deploys to `/usr/share/nginx/html/`
  - Restarts NGINX
  - Verifies deployment

## Deployment Process

### Automatic Deployment (via Pipeline)

1. Push changes to `main` or `develop` branch
2. Pipeline automatically triggers
3. Application is built and deployed to Azure VM
4. Access via: `http://<your-vm-public-ip>`

### Manual Deployment (via SCP)

```bash
# Build the application
npm run build

# Copy to VM
scp -r build/* azureuser@<your-vm-public-ip>:/tmp/deployment-tracker/

# SSH into VM
ssh azureuser@<your-vm-public-ip>

# Deploy files
sudo cp -r /tmp/deployment-tracker/* /usr/share/nginx/html/
sudo systemctl restart nginx
```

## Troubleshooting

### Build Fails
```bash
# Clear npm cache
npm cache clean --force

# Remove node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```
### NGINX Not Serving Files
```bash
# Check NGINX status
sudo systemctl status nginx

# Check NGINX configuration
sudo nginx -t

# View NGINX logs
sudo tail -f /var/log/nginx/error.log
```
### Pipeline SSH Connection Issues
1. Verify VM is running and accessible
2. **For GitHub Actions**: Check GitHub repository secrets (AZURE_VM_HOST, AZURE_VM_USERNAME, AZURE_VM_SSH_KEY)
3. **For Azure DevOps**: Check SSH service connection in Azure DevOps project settings
4. Ensure firewall rules allow SSH (port 22)
5. Verify SSH key permissions

---

## Project Structure

```
azure-devops-deployment-tracker/
├── .github/
│   ├── README.md                    # GitHub Actions documentation
│   └── workflows/
│       ├── ci-cd.yml               # Primary CI/CD pipeline
│       └── deploy.yml              # Alternative deployment workflow
├── public/
│   └── index.html                  # HTML template
├── src/
│   ├── components/
│   │   ├── Dashboard.js            # Main dashboard component
│   │   ├── Dashboard.css           # Dashboard styles
│   │   ├── DeploymentCard.js       # Individual deployment display
│   │   ├── DeploymentCard.css      # Deployment card styles
│   │   ├── EnvironmentStatus.js    # Environment health indicators
│   │   ├── EnvironmentStatus.css   # Environment status styles
│   │   ├── Header.js               # Application header with clock
│   │   ├── Header.css              # Header styles
│   │   ├── Footer.js               # Application footer
│   │   ├── Footer.css              # Footer styles
│   │   ├── MetricsPanel.js         # Metrics and statistics
│   │   └── MetricsPanel.css        # Metrics panel styles
│   ├── App.js                      # Root React component
│   ├── App.css                     # Application styles
│   ├── index.js                    # React application entry point
│   └── index.css                   # Global styles
├── azure-pipelines.yml             # Alternative CI/CD pipeline (Azure DevOps)
├── azure-pipelines-README.md       # Azure DevOps pipeline documentation
├── package.json                    # Dependencies and scripts
├── package-lock.json               # Dependency lock file
├── .gitignore                      # Git ignore rules
└── README.md                       # This file
```
Happy Learning and Deploying