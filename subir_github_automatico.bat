@echo off
chcp 65001 >nul
echo.
echo ========================================
echo   SUBIR A GITHUB - AUTOMATICO
echo ========================================
echo.
echo Tu usuario: Purple40
echo Repositorio: zeta-supplements
echo.
echo ========================================
echo   PASO 1: Verificando Git...
echo ========================================
echo.

git --version >nul 2>&1
if errorlevel 1 (
    echo ❌ Git no está instalado
    echo Instala Git desde: https://git-scm.com/download/win
    pause
    exit /b 1
)

echo ✅ Git instalado correctamente
echo.

echo ========================================
echo   PASO 2: Verificando estado...
echo ========================================
echo.

git status
echo.

echo ========================================
echo   PASO 3: Configurando remote...
echo ========================================
echo.

REM Remover remote si existe
git remote remove origin 2>nul

REM Agregar nuevo remote
git remote add origin https://github.com/Purple40/zeta-supplements.git

if errorlevel 1 (
    echo ❌ Error al configurar remote
    pause
    exit /b 1
)

echo ✅ Remote configurado: https://github.com/Purple40/zeta-supplements.git
echo.

echo ========================================
echo   PASO 4: Verificando rama...
echo ========================================
echo.

git branch -M main
echo ✅ Rama 'main' configurada
echo.

echo ========================================
echo   PASO 5: Subiendo a GitHub...
echo ========================================
echo.
echo ⚠️  IMPORTANTE:
echo    Si te pide autenticación:
echo    - Username: Purple40
echo    - Password: Usa tu Personal Access Token
echo.
echo    ¿No tienes token? Créalo aquí:
echo    https://github.com/settings/tokens
echo.
pause

git push -u origin main

if errorlevel 1 (
    echo.
    echo ========================================
    echo   ❌ ERROR AL SUBIR
    echo ========================================
    echo.
    echo Posibles causas:
    echo 1. El repositorio no existe en GitHub
    echo    Créalo en: https://github.com/new
    echo    Nombre: zeta-supplements
    echo    Público, sin README
    echo.
    echo 2. Problemas de autenticación
    echo    Crea un token en: https://github.com/settings/tokens
    echo    Marca: repo (todos los permisos)
    echo    Usa el token como contraseña
    echo.
    echo 3. El remote ya existe con otro nombre
    echo    Ejecuta: git remote -v
    echo.
    pause
    exit /b 1
)

echo.
echo ========================================
echo   ✅ ¡ÉXITO! CÓDIGO SUBIDO A GITHUB
echo ========================================
echo.
echo Tu repositorio está en:
echo https://github.com/Purple40/zeta-supplements
echo.
echo ========================================
echo   SIGUIENTE PASO: HOSTEAR EN RENDER
echo ========================================
echo.
echo 1. Ve a: https://render.com
echo 2. Regístrate con GitHub
echo 3. New + → Web Service
echo 4. Conecta: zeta-supplements
echo 5. Configura:
echo    - Build: pip install -r requirements.txt ^&^& python database/init_db.py
echo    - Start: gunicorn backend.app:app
echo    - Variables:
echo      SECRET_KEY = tu-clave-secreta
echo      DEBUG = False
echo 6. Deploy!
echo.
echo Tu sitio estará en:
echo https://zeta-supplements.onrender.com
echo.
echo ========================================
echo.
pause
