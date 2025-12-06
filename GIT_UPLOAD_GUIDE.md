# Git Setup and Upload Guide

## 📋 Prerequisites

You need to install Git first before uploading your project.

---

## Step 1: Install Git

### Download and Install Git for Windows

1. **Download Git**:
   - Go to: https://git-scm.com/download/win
   - Download the latest version (64-bit recommended)

2. **Install Git**:
   - Run the installer
   - Use default settings (recommended)
   - Make sure "Git Bash Here" option is selected
   - Complete the installation

3. **Verify Installation**:
   ```bash
   git --version
   ```
   You should see something like: `git version 2.x.x`

---

## Step 2: Configure Git (First Time Only)

After installing Git, configure your identity:

```bash
# Set your name
git config --global user.name "Your Name"

# Set your email (use your GitHub email)
git config --global user.email "your.email@example.com"

# Verify configuration
git config --list
```

---

## Step 3: Create a GitHub Repository

1. **Go to GitHub**:
   - Visit: https://github.com/new
   - Or click the "+" icon → "New repository"

2. **Repository Settings**:
   - **Repository name**: `mediia-website` (or your preferred name)
   - **Description**: "Mediia - Creative Media Production Agency Website"
   - **Visibility**: Choose Public or Private
   - **DO NOT** initialize with README, .gitignore, or license (we already have these)

3. **Create Repository**:
   - Click "Create repository"
   - Keep the page open - you'll need the repository URL

---

## Step 4: Initialize Git and Upload Your Project

### Option A: Using Command Line (Recommended)

Open PowerShell or Git Bash in your project directory and run:

```bash
# Navigate to your project
cd "c:\Users\shaji\OneDrive\Documents\Mediia\web"

# Initialize Git repository
git init

# Add all files to staging
git add .

# Create first commit
git commit -m "Initial commit - Production ready"

# Add your GitHub repository as remote
# Replace YOUR_USERNAME and YOUR_REPO with your actual values
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git

# Push to GitHub (main branch)
git branch -M main
git push -u origin main
```

### Option B: Using GitHub Desktop (Easier for Beginners)

1. **Download GitHub Desktop**:
   - Go to: https://desktop.github.com/
   - Install and sign in with your GitHub account

2. **Add Your Project**:
   - Click "File" → "Add Local Repository"
   - Browse to: `c:\Users\shaji\OneDrive\Documents\Mediia\web`
   - Click "Add Repository"

3. **Create Repository**:
   - If prompted "This directory does not appear to be a Git repository"
   - Click "Create a Repository"
   - Click "Create Repository"

4. **Publish to GitHub**:
   - Click "Publish repository" button
   - Choose repository name: `mediia-website`
   - Choose visibility (Public/Private)
   - Click "Publish Repository"

---

## Step 5: Verify Upload

After uploading, verify your repository:

1. Go to: `https://github.com/YOUR_USERNAME/YOUR_REPO`
2. You should see all your files
3. Check that `.env.local` is NOT uploaded (it's in .gitignore)

---

## 🔒 Security Check

**IMPORTANT**: Make sure these files are NOT uploaded to GitHub:

- ✅ `.env.local` - Should be in .gitignore
- ✅ `node_modules/` - Should be in .gitignore
- ✅ `.next/` - Should be in .gitignore
- ✅ Any files with API tokens or secrets

Your `.gitignore` file already protects these files.

---

## 📝 Future Updates

After the initial upload, to push updates:

```bash
# Check what changed
git status

# Add all changes
git add .

# Commit with a message
git commit -m "Description of your changes"

# Push to GitHub
git push
```

---

## 🚀 Next Steps: Deploy to Vercel

Once your code is on GitHub:

1. **Go to Vercel**: https://vercel.com/new
2. **Import Repository**: Select your GitHub repository
3. **Configure**: Vercel auto-detects Next.js settings
4. **Add Environment Variables**: Add your Sanity variables
5. **Deploy**: Click "Deploy"

---

## 🆘 Troubleshooting

### "Git is not recognized"
- Restart your terminal/PowerShell after installing Git
- Or use Git Bash instead of PowerShell

### "Permission denied (publickey)"
- Use HTTPS URL instead of SSH
- Or set up SSH keys: https://docs.github.com/en/authentication/connecting-to-github-with-ssh

### "Failed to push"
- Make sure you created the repository on GitHub first
- Check that the remote URL is correct: `git remote -v`

### ".env.local uploaded by mistake"
- Remove it: `git rm --cached .env.local`
- Commit: `git commit -m "Remove .env.local"`
- Push: `git push`
- Change your API tokens immediately!

---

## 📚 Helpful Resources

- **Git Documentation**: https://git-scm.com/doc
- **GitHub Guides**: https://guides.github.com/
- **GitHub Desktop**: https://docs.github.com/en/desktop

---

**Ready to Upload?** Follow the steps above and your project will be on GitHub! 🎉
