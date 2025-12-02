# 🚀 Guía de Deployment - ZETA SUPPLEMENTS

Esta guía te ayudará a hostear tu tienda online GRATIS en diferentes plataformas.

## 📋 Opciones de Hosting Gratuito

### 1. **Render.com** (RECOMENDADO) ⭐
- ✅ Hosting gratuito para Python/Flask
- ✅ Base de datos PostgreSQL gratis
- ✅ SSL automático (HTTPS)
- ✅ Dominio personalizado gratis
- ✅ Deploy automático desde GitHub

### 2. **Railway.app**
- ✅ $5 de crédito gratis mensual
- ✅ Deploy desde GitHub
- ✅ Base de datos incluida

### 3. **PythonAnywhere**
- ✅ Plan gratuito permanente
- ✅ Fácil de configurar
- ✅ Dominio: `tuusuario.pythonanywhere.com`

### 4. **Vercel** (Solo Frontend)
- ✅ Hosting frontend gratis
- ✅ Necesitarás backend separado

---

## 🎯 OPCIÓN 1: Render.com (Paso a Paso)

### Paso 1: Preparar el Proyecto

Ya está listo! Solo necesitas crear estos archivos adicionales:

#### 1.1 Crear `render.yaml`
```yaml
services:
  - type: web
    name: zeta-supplements
    env: python
    buildCommand: pip install -r requirements.txt && python database/init_db.py
    startCommand: gunicorn backend.app:app
    envVars:
      - key: PYTHON_VERSION
        value: 3.11.0
      - key: DATABASE_URL
        fromDatabase:
          name: zeta-db
          property: connectionString

databases:
  - name: zeta-db
    databaseName: zeta_supplements
    user: zeta_user
```

#### 1.2 Actualizar `requirements.txt`
Agregar al final:
```
gunicorn==21.2.0
psycopg2-binary==2.9.9
```

### Paso 2: Subir a GitHub

```bash
# Ya hiciste el commit, ahora crea el repo en GitHub:
# 1. Ve a https://github.com/new
# 2. Nombre: zeta-supplements
# 3. Descripción: Tienda online de suplementos deportivos
# 4. Público o Privado (tu elección)
# 5. NO inicialices con README (ya lo tienes)
# 6. Crea el repositorio

# Luego conecta tu repo local:
git remote add origin https://github.com/TU_USUARIO/zeta-supplements.git
git branch -M main
git push -u origin main
```

### Paso 3: Deploy en Render

1. **Crear cuenta en Render**
   - Ve a https://render.com
   - Regístrate con GitHub (más fácil)

2. **Nuevo Web Service**
   - Click en "New +" → "Web Service"
   - Conecta tu repositorio de GitHub
   - Selecciona `zeta-supplements`

3. **Configuración**
   - **Name:** zeta-supplements
   - **Environment:** Python 3
   - **Build Command:** `pip install -r requirements.txt && python database/init_db.py`
   - **Start Command:** `gunicorn backend.app:app`
   - **Plan:** Free

4. **Variables de Entorno**
   - Click en "Environment"
   - Agregar:
     ```
     SECRET_KEY=tu-clave-secreta-super-segura-aqui
     DEBUG=False
     MERCADOPAGO_ACCESS_TOKEN=tu-token-aqui
     MERCADOPAGO_PUBLIC_KEY=tu-public-key-aqui
     ```

5. **Deploy**
   - Click en "Create Web Service"
   - Espera 5-10 minutos
   - ¡Tu sitio estará en: `https://zeta-supplements.onrender.com`!

---

## 🎯 OPCIÓN 2: Railway.app

### Paso 1: Preparar Archivos

#### Crear `Procfile`
```
web: gunicorn backend.app:app
```

#### Crear `runtime.txt`
```
python-3.11.0
```

### Paso 2: Deploy

1. Ve a https://railway.app
2. Regístrate con GitHub
3. "New Project" → "Deploy from GitHub repo"
4. Selecciona tu repositorio
5. Railway detectará automáticamente que es Python
6. Agrega variables de entorno en Settings
7. ¡Listo! Tu URL será: `https://tu-proyecto.up.railway.app`

---

## 🎯 OPCIÓN 3: PythonAnywhere

### Paso 1: Crear Cuenta
- Ve a https://www.pythonanywhere.com
- Regístrate (plan gratuito)

### Paso 2: Configurar

1. **Abrir Bash Console**
   ```bash
   git clone https://github.com/TU_USUARIO/zeta-supplements.git
   cd zeta-supplements
   python -m venv venv
   source venv/bin/activate
   pip install -r requirements.txt
   python database/init_db.py
   ```

2. **Configurar Web App**
   - Web → Add a new web app
   - Manual configuration → Python 3.10
   - Source code: `/home/tuusuario/zeta-supplements`
   - Working directory: `/home/tuusuario/zeta-supplements`
   - WSGI file: Editar y poner:
     ```python
     import sys
     path = '/home/tuusuario/zeta-supplements'
     if path not in sys.path:
         sys.path.append(path)
     
     from backend.app import app as application
     ```

3. **Reload**
   - Click en "Reload"
   - Tu sitio: `https://tuusuario.pythonanywhere.com`

---

## 🎯 OPCIÓN 4: Vercel (Solo Frontend)

Si quieres hostear solo el frontend en Vercel y el backend en otro lado:

### Paso 1: Crear `vercel.json`
```json
{
  "version": 2,
  "builds": [
    {
      "src": "frontend/**",
      "use": "@vercel/static"
    }
  ],
  "routes": [
    {
      "src": "/(.*)",
      "dest": "/frontend/$1"
    }
  ]
}
```

### Paso 2: Deploy
```bash
npm install -g vercel
vercel login
vercel
```

---

## 🔧 Configuración Post-Deploy

### 1. Dominio Personalizado (Opcional)

**Render/Railway:**
- Settings → Custom Domain
- Agrega tu dominio
- Configura DNS según instrucciones

**Namecheap/Freenom** (dominios gratis):
- Freenom: dominios .tk, .ml, .ga gratis
- Configura DNS apuntando a tu hosting

### 2. Base de Datos en Producción

**Render (Recomendado):**
- Crea PostgreSQL database (gratis)
- Conecta automáticamente

**ElephantSQL (Alternativa):**
- Plan gratuito: 20MB PostgreSQL
- https://www.elephantsql.com

### 3. Variables de Entorno

Siempre configura en producción:
```
SECRET_KEY=clave-super-segura-diferente-a-desarrollo
DEBUG=False
DATABASE_URL=postgresql://...
MERCADOPAGO_ACCESS_TOKEN=token-produccion
MERCADOPAGO_PUBLIC_KEY=public-key-produccion
```

---

## 📊 Monitoreo y Logs

### Render
- Dashboard → Logs (en tiempo real)
- Metrics (uso de recursos)

### Railway
- Deployments → View Logs
- Metrics automáticos

### PythonAnywhere
- Web → Log files
- Error log, Server log, Access log

---

## 🚨 Troubleshooting

### Error: "Application failed to start"
```bash
# Verifica logs
# Común: falta gunicorn en requirements.txt
pip install gunicorn
pip freeze > requirements.txt
git add requirements.txt
git commit -m "Add gunicorn"
git push
```

### Error: "Database connection failed"
```bash
# Verifica DATABASE_URL en variables de entorno
# Asegúrate que psycopg2-binary está instalado
```

### Error: "Static files not loading"
```python
# En backend/app.py, verifica:
app = Flask(__name__, 
            static_folder='../frontend',
            static_url_path='')
```

---

## 💡 Tips Importantes

1. **Siempre usa HTTPS** en producción (Render/Railway lo dan gratis)
2. **Cambia SECRET_KEY** en producción
3. **DEBUG=False** en producción
4. **Backup de base de datos** regularmente
5. **Monitorea logs** para errores
6. **Usa variables de entorno** para credenciales

---

## 🎉 ¡Listo!

Tu tienda estará online en minutos. Comparte el link:
- `https://zeta-supplements.onrender.com`
- `https://tu-proyecto.up.railway.app`
- `https://tuusuario.pythonanywhere.com`

---

## 📞 Soporte

Si tienes problemas:
1. Revisa los logs de la plataforma
2. Verifica variables de entorno
3. Consulta documentación oficial:
   - Render: https://render.com/docs
   - Railway: https://docs.railway.app
   - PythonAnywhere: https://help.pythonanywhere.com

---

**Made with 💪 in Uruguay**
