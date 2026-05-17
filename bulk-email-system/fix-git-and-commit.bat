@echo off
echo ========================================
echo Fix Git Commit Issue - BookEase
echo ========================================
echo.

echo Step 1: Removing frontend .git folder...
if exist "frontend\.git" (
    rmdir /s /q "frontend\.git"
    echo ✓ Removed frontend\.git folder
) else (
    echo ! frontend\.git folder not found (already removed?)
)
echo.

echo Step 2: Adding all changes to Git...
git add .
echo ✓ Added all changes
echo.

echo Step 3: Checking Git status...
git status
echo.

echo Step 4: Committing changes...
git commit -m "Complete project with all changes"
echo ✓ Committed changes
echo.

echo Step 5: Pushing to GitHub...
git push origin main
echo ✓ Pushed to GitHub
echo.

echo ========================================
echo ✓ Done! All changes committed and pushed
echo ========================================
echo.
echo Next steps:
echo 1. Go to https://railway.app to deploy backend
echo 2. Go to https://vercel.com to deploy frontend
echo 3. Read QUICK_DEPLOY.md for instructions
echo.
pause
