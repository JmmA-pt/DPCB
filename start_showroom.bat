@echo off
cd /d "%~dp0"
echo A gerar index.html e iniciar Auto3D Showroom em http://127.0.0.1:8080 ...
python3.14 -u app.py --host 127.0.0.1 --port 8080
pause
