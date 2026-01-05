# Deployment Tracker - DevOps Dashboard

A professional React-based deployment tracking dashboard that monitors and visualizes software deployments across multiple environments (Production, Staging, Development). Built to demonstrate real-world DevOps automation capabilities.

![Deployment Tracker Dashboard](https://img.shields.io/badge/React-18.2.0-61DAFB?style=for-the-badge&logo=react)
![Azure DevOps](https://img.shields.io/badge/Azure_DevOps-Pipeline-0078D7?style=for-the-badge&logo=azuredevops)
![NGINX](https://img.shields.io/badge/NGINX-Web_Server-009639?style=for-the-badge&logo=nginx)

## 🚀 Features

- **Real-time Deployment Monitoring**: Track deployments across different environments
- **Environment Health Dashboard**: Monitor success rates and deployment statistics
- **Interactive Metrics Panel**: View total deployments, success rate, and current status
- **Professional UI**: Modern, responsive design with smooth animations
- **Deployment History**: Detailed cards showing version, commit hash, duration, and status
- **Filter by Environment**: Quick filtering for Production, Staging, and Development deployments

## 🛠️ Tech Stack

- **Frontend**: React 18.2.0
- **Styling**: Custom CSS with modern design principles
- **Build Tool**: Create React App
- **CI/CD**: Azure DevOps Pipelines
- **Deployment**: Azure VM with NGINX
- **Version Control**: Git

## 📋 Prerequisites

Before you begin, ensure you have:

- **Node.js** (v18.x or higher) and npm installed
- **Azure DevOps** account with a project
- **Azure VM** running Ubuntu (or any Linux distribution)
- **Git** for version control
- Basic knowledge of Azure Pipelines and SSH

## 🔧 Local Development Setup

### 1. Clone the Repository

```bash
git clone <your-repository-url>
cd Azure-DevOps-Pipeline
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

## ☁️ Azure VM Setup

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
az vm open-port --port 443 --resource-group deployment-tracker-rg --name deployment-tracker-vm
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

## 🔄 Azure DevOps Pipeline Setup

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

## 🎯 Deployment Process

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

## 📊 Project Structure

```
Azure-DevOps-Pipeline/
├── public/
│   └── index.html              # HTML template
├── src/
│   ├── components/
│   │   ├── Dashboard.js        # Main dashboard component
│   │   ├── DeploymentCard.js   # Individual deployment card
│   │   ├── EnvironmentStatus.js # Environment health monitoring
│   │   ├── MetricsPanel.js     # Metrics overview
│   │   ├── Header.js           # Application header
│   │   ├── Footer.js           # Application footer
│   │   └── *.css              # Component styles
│   ├── App.js                  # Root component
│   ├── App.css                 # App styles
│   ├── index.js                # Entry point
│   └── index.css               # Global styles
├── azure-pipelines.yml         # CI/CD pipeline configuration
├── package.json                # Dependencies and scripts
├── .gitignore                  # Git ignore rules
└── README.md                   # This file
```

## 🐛 Troubleshooting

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
2. Check SSH service connection in Azure DevOps
3. Ensure firewall rules allow SSH (port 22)
4. Verify SSH key permissions

---