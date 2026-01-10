# Azure DevOps Pipeline Configuration

This file (`azure-pipelines.yml`) contains the Azure DevOps pipeline configuration for the Deployment Tracker project.

## Overview

This pipeline provides an alternative CI/CD solution to GitHub Actions, offering:
- **Automated building** of the React application
- **Artifact management** for reliable deployments
- **SSH-based deployment** to Azure VMs
- **Backup and rollback** capabilities
- **Deployment verification** and health checks

## Pipeline Structure

### Stages
1. **Build Stage** - Creates production-ready artifacts
2. **Deploy Stage** - Deploys artifacts to Azure VM via SSH

### Key Features
- **Artifact Storage**: Build outputs are stored as pipeline artifacts
- **Backup Creation**: Automatic backup of current deployment before updates
- **SSH Deployment**: Secure deployment using SSH service connections
- **Health Verification**: Post-deployment checks for file existence and service status
- **Rollback Support**: Timestamped backups for emergency rollback

## Prerequisites

### Azure DevOps Organization
- Active Azure DevOps organization
- Project with repository access

### SSH Service Connection
Configure an SSH service connection named `AzureVM-SSH` in Azure DevOps:

1. Go to **Project Settings** → **Service connections**
2. Create new **SSH** service connection
3. Configure:
   - **Host name**: Your Azure VM public IP
   - **Port**: 22
   - **Username**: `azureuser` (or your SSH username)
   - **Private Key**: Your SSH private key

### Azure VM Requirements
- Ubuntu-based Azure VM
- NGINX installed and configured
- SSH access enabled
- Web root at `/usr/share/nginx/html`

## Configuration Variables

| Variable | Default | Description |
|----------|---------|-------------|
| `nodeVersion` | `18.x` | Node.js version for building |
| `buildPath` | `build` | React build output directory |

## Deployment Process

1. **Trigger**: Push to `main` or `develop` branches
2. **Build**: Install dependencies, run tests, create production build
3. **Artifact**: Archive and publish build files
4. **Deploy**: Download artifacts, backup current deployment
5. **Update**: Copy new files, set permissions, restart NGINX
6. **Verify**: Check file deployment and service health

## Security Considerations

- SSH keys should be generated specifically for CI/CD
- Service connections use encrypted storage
- Private keys are not stored in repository
- Consider using Azure Key Vault for enhanced security

## Troubleshooting

### Common Issues
- **SSH Connection Failed**: Verify service connection configuration
- **Permission Denied**: Check SSH key and VM user permissions
- **NGINX Not Starting**: Review NGINX configuration syntax
- **Files Not Deployed**: Check artifact download and file paths

### Logs and Debugging
- Pipeline logs show detailed execution steps
- SSH task outputs include command execution results
- Deployment verification provides health check results

## Alternative Solutions

For simpler deployment workflows, consider:
- **GitHub Actions**: `ci-cd.yml` - Primary CI/CD solution
- **Manual Deployment**: Direct SCP/rsync for development

This Azure DevOps pipeline provides enterprise-grade CI/CD capabilities with robust artifact management and deployment verification.