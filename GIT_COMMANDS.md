# Quick Git Commands Reference

## 🚀 First Time Setup (After Installing Git)

```bash
# Configure Git
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"

# Navigate to project
cd "c:\Users\shaji\OneDrive\Documents\Mediia\web"

# Initialize repository
git init

# Add all files
git add .

# First commit
git commit -m "Initial commit - Production ready"

# Add GitHub remote (replace with your repo URL)
git remote add origin https://github.com/YOUR_USERNAME/mediia-website.git

# Push to GitHub
git branch -M main
git push -u origin main
```

---

## 📝 Daily Git Workflow

```bash
# Check status
git status

# Add all changes
git add .

# Commit changes
git commit -m "Your commit message"

# Push to GitHub
git push
```

---

## 🔍 Useful Commands

```bash
# View commit history
git log --oneline

# View remote repository
git remote -v

# Pull latest changes
git pull

# Create new branch
git checkout -b feature-name

# Switch branches
git checkout main

# Merge branch
git merge feature-name
```

---

## ⚠️ Before You Start

1. **Install Git**: https://git-scm.com/download/win
2. **Create GitHub Account**: https://github.com/signup
3. **Create Repository**: https://github.com/new

---

## 📋 Checklist

- [ ] Git installed
- [ ] Git configured (name & email)
- [ ] GitHub account created
- [ ] GitHub repository created
- [ ] Project initialized with `git init`
- [ ] Files committed
- [ ] Pushed to GitHub
- [ ] Verified on GitHub website

---

**Need detailed help?** See `GIT_UPLOAD_GUIDE.md`
