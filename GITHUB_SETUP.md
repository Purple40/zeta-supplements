# 🚀 Guía Rápida: Subir a GitHub y Hostear Gratis

## 📝 Paso 1: Crear Repositorio en GitHub

1. **Ve a GitHub**
   - Abre: https://github.com/new
   - O click en el "+" arriba a la derecha → "New repository"

2. **Configurar Repositorio**
   ```
   Repository name: zeta-supplements
   Description: 🏋️ Tienda online de suplementos y ropa deportiva - Old School Bodybuilding
   
   ⚠️ IMPORTANTE:
   ✅ Público (para hosting gratis)
   ❌ NO marques "Add a README file"
   ❌ NO marques "Add .gitignore"
   ❌ NO marques "Choose a license"
   ```

3. **Click en "Create repository"**

---

## 💻 Paso 2: Conectar tu Proyecto Local

Copia y pega estos comandos en tu terminal (Git Bash):

```bash
# Conectar con tu repositorio de GitHub
git remote add origin https://github.com/TU_USUARIO/zeta-supplements.git

# Verificar que se agregó correctamente
git remote -v

# Subir todo a GitHub
git push -u origin main
```

**Reemplaza `TU_USUARIO` con tu nombre de usuario de GitHub**

Ejemplo:
```bash
git remote add origin https://github.com/Purple40/zeta-supplements.git
git push -u origin main
```

---

## 🔐 Si te pide autenticación

### Opción 1: Personal Access Token (Recomendado)

1. **Crear Token**
   - Ve a: https://github.com/settings/tokens
   - Click en "Generate new token" → "Generate new token (classic)"
   - Nombre: `zeta-supplements-deploy`
   - Selecciona: `repo` (todos los permisos de repositorio)
   - Click en "Generate token"
   - **¡COPIA EL TOKEN AHORA!** (no lo verás de nuevo)

2. **Usar Token**
   ```bash
   # Cuando te pida password, pega el token
   Username: TU_USUARIO
   Password: ghp_xxxxxxxxxxxxxxxxxxxx (tu token)
   ```

### Opción 2: GitHub CLI (Más fácil)

```bash
# Instalar GitHub CLI
winget install --id GitHub.cli

# Autenticarse
gh auth login

# Seguir las instrucciones en pantalla
```

---

## 🌐 Paso 3: Hostear GRATIS en Render

### 3.1 Crear Cuenta en Render

1. Ve a: https://render.com
2. Click en "Get Started"
3. **Regístrate con GitHub** (más fácil)
4. Autoriza Render a acceder a tus repositorios

### 3.2 Crear Web Service

1. **Dashboard de Render**
   - Click en "New +" (arriba a la derecha)
   - Selecciona "Web Service"

2. **Conectar Repositorio**
   - Busca `zeta-supplements`
   - Click en "Connect"

3. **Configuración del Servicio**
   ```
   Name: zeta-supplements
   Region: Oregon (US West) o el más cercano
   Branch: main
   Runtime: Python 3
   
   Build Command:
   pip install -r requirements.txt && python database/init_db.py
   
   Start Command:
   gunicorn backend.app:app
   
   Instance Type: Free
   ```

4. **Variables de Entorno** (Environment)
   
   Click en "Advanced" → "Add Environment Variable"
   
   Agregar estas variables:
   ```
   SECRET_KEY = tu-clave-super-secreta-cambiala-123456
   DEBUG = False
   PYTHON_VERSION = 3.11.0
   ```
   
   **Opcional (para MercadoPago después):**
   ```
   MERCADOPAGO_ACCESS_TOKEN = (dejar vacío por ahora)
   MERCADOPAGO_PUBLIC_KEY = (dejar vacío por ahora)
   ```

5. **Deploy**
   - Click en "Create Web Service"
   - Espera 5-10 minutos mientras se despliega
   - ¡Verás los logs en tiempo real!

### 3.3 ¡Tu Sitio Está Vivo! 🎉

Tu URL será algo como:
```
https://zeta-supplements.onrender.com
```

**Compártela con quien quieras!**

---

## 🔄 Actualizar tu Sitio (Después de Cambios)

Cada vez que hagas cambios y quieras actualizarlos:

```bash
# 1. Guardar cambios
git add .
git commit -m "Descripción de los cambios"

# 2. Subir a GitHub
git push

# 3. Render detectará automáticamente y re-desplegará
# (toma 2-5 minutos)
```

---

## 🎨 Personalizar Antes de Compartir

### Cambiar Nombre de la Tienda

**Archivo: `backend/config.py`** (línea 22)
```python
STORE_NAME = "TU NOMBRE AQUI"  # Cambia "ZETA SUPPLEMENTS"
```

### Cambiar Colores

**Archivo: `frontend/css/styles.css`** (líneas 6-18)
```css
:root {
    --color-primary: #dc2626;  /* Rojo principal */
    --color-bg-dark: #0a0a0a;  /* Fondo negro */
    /* Cambia estos valores */
}
```

### Agregar tus Productos

**Archivo: `database/init_db.py`** (línea 50+)
```python
# Edita los productos de ejemplo
# O agrega los tuyos
```

Después de cambiar:
```bash
git add .
git commit -m "Personalización inicial"
git push
```

---

## 📱 Dominio Personalizado (Opcional)

### Opción 1: Dominio Gratis (.tk, .ml, .ga)

1. **Freenom** (dominios gratis)
   - Ve a: https://www.freenom.com
   - Busca tu dominio: `zetasupplements.tk`
   - Regístrate y obtén el dominio gratis

2. **Configurar DNS**
   - En Freenom → Management Tools → Nameservers
   - Usa nameservers personalizados:
     ```
     ns1.render-external.com
     ns2.render-external.com
     ```

3. **En Render**
   - Settings → Custom Domain
   - Agrega: `zetasupplements.tk`
   - Sigue las instrucciones

### Opción 2: Subdominio de Render (Gratis)

Ya lo tienes:
```
https://zeta-supplements.onrender.com
```

---

## 🐛 Solución de Problemas

### "Build failed"
```bash
# Verifica que requirements.txt esté correcto
# Asegúrate que gunicorn esté incluido
```

### "Application failed to start"
```bash
# Revisa los logs en Render
# Verifica que el Start Command sea correcto:
gunicorn backend.app:app
```

### "502 Bad Gateway"
```bash
# Espera 2-3 minutos más
# El servicio puede tardar en iniciar la primera vez
```

### Cambios no se reflejan
```bash
# Asegúrate de hacer push:
git push

# Verifica en Render → Events que se esté desplegando
```

---

## 📊 Monitorear tu Sitio

### En Render Dashboard:

1. **Logs** - Ver logs en tiempo real
2. **Metrics** - CPU, memoria, requests
3. **Events** - Historial de deploys
4. **Settings** - Configuración

### Comandos útiles:

```bash
# Ver estado del repositorio
git status

# Ver historial de commits
git log --oneline

# Ver ramas
git branch

# Ver remotes
git remote -v
```

---

## 🎯 Checklist Final

Antes de compartir tu sitio:

- [ ] Repositorio subido a GitHub
- [ ] Sitio desplegado en Render
- [ ] Sitio carga correctamente
- [ ] Productos se ven bien
- [ ] Carrito funciona
- [ ] Nombre personalizado
- [ ] Colores ajustados
- [ ] Información de contacto actualizada
- [ ] Imágenes agregadas (o placeholders funcionando)

---

## 🚀 ¡Listo para Compartir!

Tu tienda está online en:
```
https://zeta-supplements.onrender.com
```

Comparte el link por:
- WhatsApp
- Instagram
- Facebook
- Email
- ¡Donde quieras!

---

## 💡 Próximos Pasos

1. **Agregar Productos Reales**
   - Edita `database/init_db.py`
   - Sube imágenes a `static/images/products/`

2. **Configurar Pagos**
   - Crea cuenta en MercadoPago
   - Agrega credenciales en Render

3. **Marketing**
   - Crea Instagram de la tienda
   - Comparte en grupos de gym
   - Ofrece descuento de lanzamiento

4. **Mejorar**
   - Agrega más productos
   - Mejora descripciones
   - Agrega testimonios

---

**¡Tu tienda online está lista para vender! 💪🏋️**

Made with 🔥 in Uruguay
