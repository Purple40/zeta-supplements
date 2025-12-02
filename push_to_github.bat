@echo off
echo ========================================
echo   SUBIR A GITHUB - ZETA SUPPLEMENTS
echo ========================================
echo.

set /p username="Ingresa tu usuario de GitHub: "

echo.
echo Conectando con GitHub...
git remote add origin https://github.com/%username%/zeta-supplements.git

echo.
echo Verificando conexion...
git remote -v

echo.
echo ========================================
echo   SUBIENDO ARCHIVOS A GITHUB
echo ========================================
echo.
echo Esto puede tomar unos segundos...
echo.

git push -u origin main

echo.
echo ========================================
echo   COMPLETADO
echo ========================================
echo.
echo Tu codigo esta en:
echo https://github.com/%username%/zeta-supplements
echo.
echo Ahora sigue los pasos en GITHUB_SETUP.md
echo para hostear gratis en Render.com
echo.
pause
