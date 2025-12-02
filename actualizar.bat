@echo off
echo ========================================
echo   ACTUALIZANDO DEPENDENCIAS
echo ========================================
echo.

echo Activando entorno virtual...
call venv\Scripts\activate.bat

echo.
echo Actualizando pip...
python -m pip install --upgrade pip

echo.
echo Desinstalando SQLAlchemy antigua...
pip uninstall -y SQLAlchemy

echo.
echo Instalando dependencias actualizadas...
pip install --upgrade -r requirements.txt

echo.
echo ========================================
echo   ACTUALIZACION COMPLETA
echo ========================================
echo.
echo Ahora ejecuta start.bat para iniciar
echo.
pause
