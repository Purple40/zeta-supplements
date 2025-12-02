# 🚀 INICIO RÁPIDO - ZETA SUPPLEMENTS

## ⚡ Pasos para Iniciar (5 minutos)

### 1️⃣ Instalar Python
Si no tienes Python instalado:
- **Windows:** Descarga desde https://www.python.org/downloads/
- **Linux/Mac:** Ya viene instalado

Verifica la instalación:
```bash
python --version
# Debe mostrar Python 3.8 o superior
```

### 2️⃣ Ejecutar el Script de Inicio

**Windows:**
```bash
# Doble click en:
start.bat
```

**Linux/Mac:**
```bash
chmod +x start.sh
./start.sh
```

### 3️⃣ Abrir en el Navegador
```
http://localhost:5000
```

¡Listo! Tu tienda está funcionando 🎉

---

## 🔧 Si el Script Falla

### Opción Manual:

```bash
# 1. Crear entorno virtual
python -m venv venv

# 2. Activar entorno
# Windows:
venv\Scripts\activate
# Linux/Mac:
source venv/bin/activate

# 3. Instalar dependencias
pip install Flask Flask-CORS SQLAlchemy python-dotenv mercadopago

# 4. Inicializar base de datos
python database/init_db.py

# 5. Iniciar servidor
python backend/app.py
```

---

## 📝 Primeros Pasos Después de Iniciar

### 1. Explorar la Tienda
- Navega por las diferentes secciones
- Prueba agregar productos al carrito
- Simula un checkout

### 2. Personalizar
- **Nombre:** Edita `backend/config.py`
- **Colores:** Edita `frontend/css/styles.css`
- **Productos:** Edita `database/init_db.py` y ejecuta de nuevo

### 3. Agregar Imágenes
- Coloca tus imágenes en `static/images/products/`
- Nombres: `whey-isolate.jpg`, `creatine.jpg`, etc.
- Ver `static/images/README.md` para la lista completa

### 4. Configurar Pagos (Opcional)
- Crea cuenta en MercadoPago: https://www.mercadopago.com.uy/developers
- Copia `.env.example` a `.env`
- Agrega tus credenciales de MercadoPago

---

## ❓ Problemas Comunes

### "No se encuentra Python"
```bash
# Instala Python desde python.org
# Asegúrate de marcar "Add Python to PATH"
```

### "Puerto 5000 en uso"
```bash
# Cambia el puerto en backend/app.py línea 78:
app.run(debug=True, host='0.0.0.0', port=5001)
```

### "No se cargan los productos"
```bash
# Reinicia la base de datos:
python database/init_db.py
```

### "Error de módulos"
```bash
# Reinstala dependencias:
pip install -r requirements.txt
```

---

## 📚 Documentación Completa

- **README.md** - Información general del proyecto
- **INSTALACION.md** - Guía detallada de instalación
- **IMAGENES.md** - Cómo agregar imágenes de productos

---

## 🎯 Próximos Pasos

1. ✅ Iniciar la aplicación
2. ✅ Explorar todas las funcionalidades
3. ✅ Personalizar nombre y colores
4. ✅ Agregar tus productos reales
5. ✅ Agregar imágenes de productos
6. ✅ Configurar MercadoPago
7. ✅ ¡Empezar a vender!

---

## 💪 ¡Éxito con tu Tienda!

**ZETA SUPPLEMENTS**
*OLD SCHOOL BODYBUILDING*

NO PAIN, NO GAIN 🏋️
