# GitHub Push Instructions for Digital Lost & Found

## Step 1: Install Git (if not already installed)
Download Git from: https://git-scm.com/download/win
- Run the installer and follow default options
- Restart your PowerShell after installation

## Step 2: Configure Git (first time only)
After installing Git, open PowerShell and run:
```powershell
git config --global user.name "Your Name"
git config --global user.email "your.email@github.com"
```

## Step 3: Create a Repository on GitHub
1. Go to https://github.com/Arjunking-ops
2. Click the "+" icon in top right corner
3. Select "New repository"
4. Fill in details:
   - Repository name: `digital-lost-found` (or your preferred name)
   - Description: `A photo-based web portal for college campus to report and claim lost items`
   - Set to Public (or Private)
   - Do NOT initialize with README, .gitignore, or license (we have these already)
5. Click "Create repository"

## Step 4: Clone or Push the Project
After creating the repo, GitHub will show you commands. Use these in PowerShell:

```powershell
# Navigate to your project
cd c:\Users\HP\OneDrive\Desktop\detect

# Initialize git (first time)
git init

# Add all files
git add .

# Create initial commit
git commit -m "Initial commit: Digital Lost & Found web application"

# Add remote repository (replace YOUR-REPO-NAME)
git remote add origin https://github.com/Arjunking-ops/digital-lost-found.git

# Rename branch to main (if needed)
git branch -M main

# Push to GitHub
git push -u origin main
```

## Step 5: Enter GitHub Credentials
When prompted, enter:
- Username: Arjunking-ops
- Password: Your GitHub personal access token (not your password)

### To Create a Personal Access Token:
1. Go to https://github.com/settings/tokens
2. Click "Generate new token"
3. Select scopes: repo (full control of private repositories)
4. Copy the token and use it as password when prompted

## Troubleshooting

### If you get "permission denied"
- Make sure you're using a Personal Access Token, not your password
- Regenerate the token with proper permissions

### If remote already exists
```powershell
git remote remove origin
git remote add origin https://github.com/Arjunking-ops/your-repo-name.git
```

### If you want to update after changes
```powershell
git add .
git commit -m "Your commit message"
git push
```

## After Pushing

Your repository will be available at:
https://github.com/Arjunking-ops/digital-lost-found

Share this link to showcase your project! 🎉
