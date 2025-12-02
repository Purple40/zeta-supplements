# 🚀 SUBIR A GITHUB AHORA - 3 PASOS SIMPLES

## ✅ Tu código está listo con 5 commits

---

## 📝 PASO 1: Crear Repositorio (2 minutos)

### Opción A: Desde el Navegador (MÁS FÁCIL)

1. **Abre este link:** https://github.com/new

2. **Completa el formulario:**
   ```
   Repository name: zeta-supplements
   
   Description: 🏋️ Tienda online de suplementos deportivos - Old School Bodybuilding
   
   ✅ Public (para hosting gratis)
   
   ❌ NO marques "Add a README file"
   ❌ NO marques "Add .gitignore"  
   ❌ NO marques "Choose a license"
   ```

3. **Click en "Create repository"**

4. **IMPORTANTE:** Después de crear, GitHub te mostrará una página con comandos. **NO CIERRES ESA PÁGINA** todavía.

---

## 💻 PASO 2: Conectar y Subir (30 segundos)

En esa página de GitHub que se abrió, busca la sección que dice:
**"…or push an existing repository from the command line"**

Verás algo como esto:
```bash
git remote add origin https://github.com/Purple40/zeta-supplements.git
git branch -M main
git push -u origin main
```

### Copia esos 3 comandos y pégalos en Git Bash (uno por uno)

**O ejecuta estos comandos directamente:**

```bash
git remote add origin https://github.com/Purple40/zeta-supplements.git
git branch -M main
git push -u origin main
```

**Si te pide usuario/contraseña:**
- Username: `Purple40`
- Password: Usa tu Personal Access Token (no tu contraseña normal)

---

## 🌐 PASO 3: Verificar (10 segundos)

1. Refresca la página de GitHub
2. Deberías ver todos tus archivos
3. ¡Listo! Tu código está en GitHub

**Tu repositorio estará en:**
```
https://github.com/Purple40/zeta-supplements
```

---

## 🎯 SIGUIENTE: Hostear en Render

Una vez que tu código esté en GitHub, sigue estos pasos para tener tu sitio online:

### 1. Ir a Render
- Ve a: https://render.com
- Click "Get Started"
- **Regístrate con GitHub** (más fácil)

### 2. Crear Web Service
- Click "New +" → "Web Service"
- Busca y selecciona: `zeta-supplements`
- Click "Connect"

### 3. Configuración
```
Name: zeta-supplements
Region: Oregon (US West)
Branch: main
Runtime: Python 3

Build Command:
pip install -r requirements.txt && python database/init_db.py

Start Command:
gunicorn backend.app:app

Instance Type: Free
```

### 4. Variables de Entorno
Click "Advanced" → "Add Environment Variable"

```
SECRET_KEY = tu-clave-super-secreta-cambiame-123
DEBUG = False
PYTHON_VERSION = 3.11.0
```

### 5. Deploy
- Click "Create Web Service"
- Espera 5-10 minutos
- ¡Tu sitio estará en: `https://zeta-supplements.onrender.com`!

---

## 🆘 Si algo falla

### Error: "remote origin already exists"
```bash
git remote remove origin
git remote add origin https://github.com/Purple40/zeta-supplements.git
git push -u origin main
```

### Error: "Repository not found"
- Verifica que creaste el repositorio en GitHub
- Verifica que el nombre sea exactamente: `zeta-supplements`
- Verifica tu usuario: `Purple40`

### Error de autenticación
1. Ve a: https://github.com/settings/tokens
2. Click "Generate new token" → "Generate new token (classic)"
3. Marca: `repo` (todos los permisos de repo)
4. Click "Generate token"
5. **COPIA EL TOKEN** (no lo volverás a ver)
6. Usa ese token como contraseña cuando Git te lo pida

---

## ✨ Resumen Ultra-Rápido

```bash
# 1. Crear repo en: https://github.com/new
#    Nombre: zeta-supplements
#    Público, sin README

# 2. Ejecutar en Git Bash:
git remote add origin https://github.com/Purple40/zeta-supplements.git
git push -u origin main

# 3. Ir a Render: https://render.com
#    New + → Web Service → Conectar zeta-supplements
#    ¡Listo en 10 minutos!
```

---

## 📞 Links Útiles

- **Crear repo:** https://github.com/new
- **Tus repos:** https://github.com/Purple40?tab=repositories
- **Render:** https://render.com
- **Tokens GitHub:** https://github.com/settings/tokens

---

**¡Tu tienda estará online en menos de 15 minutos! 💪🏋️**
