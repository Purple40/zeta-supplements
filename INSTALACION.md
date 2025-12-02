# 🏋️ ZETA SUPPLEMENTS - Guía de Instalación

## 📋 Requisitos Previos

- Python 3.8 o superior
- pip (gestor de paquetes de Python)
- Git (opcional, para clonar el repositorio)

## 🚀 Instalación Rápida

### Windows

1. **Doble click en `start.bat`**
   - El script automáticamente:
     - Creará el entorno virtual
     - Instalará las dependencias
     - Inicializará la base de datos
     - Iniciará el servidor

2. **Abre tu navegador en:** `http://localhost:5000`

### Linux / Mac

1. **Dar permisos de ejecución:**
   ```bash
   chmod +x start.sh
   ```

2. **Ejecutar el script:**
   ```bash
   ./start.sh
   ```

3. **Abre tu navegador en:** `http://localhost:5000`

## 📦 Instalación Manual

### 1. Crear Entorno Virtual

**Windows:**
```bash
python -m venv venv
venv\Scripts\activate
```

**Linux/Mac:**
```bash
python3 -m venv venv
source venv/bin/activate
```

### 2. Instalar Dependencias

```bash
pip install -r requirements.txt
```

### 3. Configurar Variables de Entorno (Opcional)

Copia el archivo `.env.example` a `.env` y configura tus credenciales:

```bash
cp .env.example .env
```

Edita `.env` con tus datos:
- `MERCADOPAGO_ACCESS_TOKEN`: Tu token de MercadoPago
- `MERCADOPAGO_PUBLIC_KEY`: Tu clave pública de MercadoPago
- `STORE_EMAIL`: Email de contacto de tu tienda
- `STORE_PHONE`: Teléfono de contacto

### 4. Inicializar Base de Datos

```bash
python database/init_db.py
```

Esto creará:
- Base de datos SQLite
- Categorías predefinidas
- Productos de ejemplo

### 5. Iniciar Servidor

```bash
python backend/app.py
```

El servidor estará disponible en: `http://localhost:5000`

## 🔧 Configuración de MercadoPago

Para habilitar pagos con MercadoPago:

1. **Crear cuenta en MercadoPago:**
   - Visita: https://www.mercadopago.com.uy/developers

2. **Obtener credenciales:**
   - Ve a "Tus integraciones" → "Credenciales"
   - Copia el `Access Token` y `Public Key`

3. **Configurar en `.env`:**
   ```
   MERCADOPAGO_ACCESS_TOKEN=tu_access_token_aqui
   MERCADOPAGO_PUBLIC_KEY=tu_public_key_aqui
   ```

## 📁 Estructura del Proyecto

```
/
├── backend/              # Backend Flask
│   ├── app.py           # Aplicación principal
│   ├── config.py        # Configuración
│   ├── models.py        # Modelos de BD
│   └── routes.py        # Rutas API
├── frontend/            # Frontend
│   ├── index.html       # Página principal
│   ├── css/
│   │   └── styles.css   # Estilos
│   └── js/
│       ├── main.js      # JavaScript principal
│       ├── productos.js # Gestión de productos
│       └── carrito.js   # Carrito de compras
├── database/            # Base de datos
│   └── init_db.py       # Script de inicialización
├── static/              # Archivos estáticos
│   └── images/          # Imágenes
├── requirements.txt     # Dependencias Python
├── .env.example         # Ejemplo de variables de entorno
└── README.md           # Documentación
```

## 🛠️ Comandos Útiles

### Reiniciar Base de Datos
```bash
python database/init_db.py
```

### Ver Logs del Servidor
Los logs se muestran en la consola donde ejecutaste el servidor.

### Detener el Servidor
Presiona `Ctrl + C` en la terminal.

## 🎨 Personalización

### Cambiar Nombre de la Tienda

Edita `backend/config.py`:
```python
STORE_NAME = "TU NOMBRE AQUI"
```

### Agregar Productos

1. **Manualmente en la BD:**
   - Edita `database/init_db.py`
   - Agrega productos al array `products`
   - Ejecuta: `python database/init_db.py`

2. **Crear panel de administración** (próximamente)

### Cambiar Colores

Edita `frontend/css/styles.css`:
```css
:root {
    --color-primary: #dc2626;  /* Rojo principal */
    --color-bg-dark: #0a0a0a;  /* Fondo oscuro */
    /* ... más variables ... */
}
```

## 🐛 Solución de Problemas

### Error: "No module named 'flask'"
```bash
pip install -r requirements.txt
```

### Error: "Port 5000 already in use"
Cambia el puerto en `backend/app.py`:
```python
app.run(debug=True, host='0.0.0.0', port=5001)
```

### La base de datos no se crea
Verifica que la carpeta `database/` exista y tengas permisos de escritura.

### Los productos no se muestran
1. Verifica que la BD esté inicializada: `python database/init_db.py`
2. Revisa la consola del navegador (F12) para errores
3. Verifica que el servidor esté corriendo

## 📞 Soporte

Si tienes problemas:
1. Revisa los logs en la consola
2. Verifica que todas las dependencias estén instaladas
3. Asegúrate de estar usando Python 3.8+

## 🚀 Próximos Pasos

1. **Agregar tus productos reales**
2. **Configurar MercadoPago**
3. **Personalizar diseño y colores**
4. **Agregar imágenes de productos**
5. **Configurar dominio propio**
6. **Implementar panel de administración**

## 📝 Notas Importantes

- **Modo Desarrollo:** El servidor está en modo DEBUG. Para producción, cambia `DEBUG=False` en `.env`
- **Base de Datos:** SQLite es ideal para desarrollo. Para producción, considera PostgreSQL
- **Seguridad:** Cambia el `SECRET_KEY` en producción
- **Imágenes:** Agrega imágenes reales en `static/images/products/`

¡Listo! Tu tienda ZETA SUPPLEMENTS está funcionando 🏋️💪
