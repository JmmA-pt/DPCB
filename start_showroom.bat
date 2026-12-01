@echo off
cd /d "%~dp0"
echo A iniciar Auto3D Showroom em http://127.0.0.1:8080 ...
start "" http://127.0.0.1:8080
python3.14 -u server.py --host 127.0.0.1 --port 8080
pause
