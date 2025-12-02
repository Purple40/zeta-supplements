# 🚀 GUÍA RÁPIDA: Subir a GitHub

## ⚡ Opción 1: Script Automático (MÁS FÁCIL)

1. **Crear repositorio en GitHub primero:**
   - Ve a: https://github.com/new
   - Nombre: `zeta-supplements`
   - ✅ Público
   - ❌ NO marques nada más
   - Click "Create repository"

2. **Ejecutar script:**
   ```
   Doble click en: push_to_github.bat
   ```
   
3. **Ingresar tu usuario de GitHub cuando te lo pida**

4. **¡Listo!** Tu código estará en GitHub

---

## 💻 Opción 2: Manual (Comandos)

### Paso 1: Crear Repositorio en GitHub
- https://github.com/new
- Nombre: `zeta-supplements`
- Público
- Create repository

### Paso 2: Conectar y Subir

Abre Git Bash y ejecuta:

```bash
# Reemplaza TU_USUARIO con tu usuario de GitHub
git remote add origin https://github.com/TU_USUARIO/zeta-supplements.git

# Subir todo
git push -u origin main
```

**Ejemplo:**
```bash
git remote add origin https://github.com/Purple40/zeta-supplements.git
git push -u origin main
```

---

## 🔐 Autenticación

Si te pide usuario y contraseña:

### Opción A: Personal Access Token

1. Ve a: https://github.com/settings/tokens
2. "Generate new token (classic)"
3. Nombre: `zeta-deploy`
4. Marca: `repo`
5. Generate token
6. **Copia el token**

Cuando hagas push:
```
Username: TU_USUARIO
Password: ghp_xxxxxxxxxxxxx (pega tu token aquí)
```

### Opción B: GitHub CLI (Recomendado)

```bash
# Instalar
winget install --id GitHub.cli

# Autenticar
gh auth login

# Seguir instrucciones
```

---

## ✅ Verificar que Subió

Ve a: `https://github.com/TU_USUARIO/zeta-supplements`

Deberías ver todos tus archivos.

---

## 🌐 Siguiente Paso: Hostear Gratis

Ahora que está en GitHub, sigue la guía:

📄 **GITHUB_SETUP.md** - Paso 3: Hostear en Render

O directamente:
1. Ve a https://render.com
2. Regístrate con GitHub
3. New + → Web Service
4. Conecta `zeta-supplements`
5. ¡Listo en 5 minutos!

Tu sitio estará en:
```
https://zeta-supplements.onrender.com
```

---

## 🔄 Actualizar Después

Cada vez que hagas cambios:

```bash
git add .
git commit -m "Descripción del cambio"
git push
```

Render detectará automáticamente y actualizará tu sitio.

---

## 🆘 Problemas Comunes

### "remote origin already exists"
```bash
git remote remove origin
# Luego vuelve a agregar
git remote add origin https://github.com/TU_USUARIO/zeta-supplements.git
```

### "Authentication failed"
- Usa Personal Access Token en vez de contraseña
- O instala GitHub CLI: `gh auth login`

### "Permission denied"
- Verifica que el repositorio sea tuyo
- Verifica que tu token tenga permisos `repo`

---

## 📞 Ayuda

Si tienes problemas, revisa:
- **GITHUB_SETUP.md** - Guía completa paso a paso
- **DEPLOYMENT.md** - Opciones de hosting

---

**¡Tu tienda estará online en minutos! 🚀**
