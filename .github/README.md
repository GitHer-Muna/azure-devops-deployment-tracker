# GitHub Actions Workflows

This directory contains GitHub Actions workflows for the Deployment Tracker project.

## Available Workflows

### 🔄 `ci-cd.yml` - Primary CI/CD Pipeline
- **Purpose**: Complete CI/CD pipeline with testing, building, and deployment
- **Triggers**:
  - Push to `main` or `develop` branches
  - Pull requests targeting `main` branch
- **Features**:
  - Automated testing with coverage
  - Production build creation
  - Deployment to Azure VM (main branch only)
  - Uses separate actions for file transfer and service restart

### 🚀 `deploy.yml` - Alternative Deployment Workflow
- **Purpose**: Simplified deployment workflow for direct server updates
- **Triggers**:
  - Push to `main` branch
  - Manual trigger via GitHub UI (`workflow_dispatch`)
- **Features**:
  - Automated testing and building
  - Direct SSH script execution for deployment
  - Uses hardcoded server details (consider using secrets for production)

## Configuration

Both workflows require the following GitHub repository secrets:

- `AZURE_VM_HOST` - Azure VM public IP address
- `AZURE_VM_USERNAME` - SSH username (typically `azureuser`)
- `AZURE_VM_SSH_KEY` or `AZURE_VM_SSH_PRIVATE_KEY` - Private SSH key for authentication

## Usage

### Automatic Deployment
Push changes to the `main` branch to trigger automatic deployment.

### Manual Deployment
1. Go to the **Actions** tab in your GitHub repository
2. Select the **Deploy to Azure VM** workflow
3. Click **Run workflow** to trigger manual deployment

## Security Notes

- SSH keys should be generated specifically for CI/CD use
- Avoid committing private keys to the repository
- Regularly rotate SSH keys and update repository secrets
- Consider using GitHub's built-in secret scanning for additional security