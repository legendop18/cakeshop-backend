@echo off
echo Starting Sweet Moments Backend Server...
echo.
echo Make sure MongoDB is running before starting the server!
echo.
cd /d %~dp0
node server.js
pause

