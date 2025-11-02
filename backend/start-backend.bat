@echo off
echo ================================
echo    Grilli Restaurant Backend
echo ================================
echo Starting Backend Server...
cd /d "%~dp0"

:: Kill any existing Java processes
taskkill /F /IM java.exe 2>nul

:: Start Maven Spring Boot application
echo Running: mvn spring-boot:run -Dspring.profiles.active=simple
mvn spring-boot:run -Dspring.profiles.active=simple

echo Backend stopped.
pause
