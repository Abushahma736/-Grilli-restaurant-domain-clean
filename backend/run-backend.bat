@echo off
echo Starting Grilli Restaurant Backend...
cd /d "%~dp0"
mvn spring-boot:run -Dspring.profiles.active=simple -q
pause
