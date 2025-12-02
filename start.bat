@echo off
echo ========================================
echo   ZETA SUPPLEMENTS - Inicio Rapido
echo ========================================
echo.

REM Verificar si existe el entorno virtual
if not exist "venv" (
    echo [1/4] Creando entorno virtual...
    python -m venv venv
    echo.
)

REM Activar entorno virtual
echo [2/4] Activando entorno virtual...
call venv\Scripts\activate.bat
echo.

REM Instalar dependencias
echo [3/4] Instalando dependencias...
pip install -r requirements.txt
echo.

REM Inicializar base de datos
echo [4/4] Inicializando base de datos...
python database\init_db.py
echo.

echo ========================================
echo   Iniciando servidor...
echo ========================================
echo.
echo   Accede a: http://localhost:5000
echo   Presiona Ctrl+C para detener
echo.

REM Iniciar servidor
python backend\app.py

pause
