@echo off
echo ========================================
echo   QUICK SMS TEST
echo ========================================
echo.

echo Step 1: Testing Environment Variables...
cd backend
node test-env.js
echo.

echo Step 2: Testing SMS API Directly...
echo IMPORTANT: Edit test-sms-direct.js and change TEST_PHONE to your number!
echo.
cd ..
node test-sms-direct.js
echo.

echo ========================================
echo   TEST COMPLETE
echo ========================================
echo.
echo Did you receive SMS on your phone?
echo   YES → Fast2SMS is working! Start the app now.
echo   NO  → Check Fast2SMS dashboard for errors.
echo.
echo Dashboard: https://www.fast2sms.com/dashboard
echo.
pause
