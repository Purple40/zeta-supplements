# 🏋️ ZETA SUPPLEMENTS - Tienda Online

> Tienda online de suplementos deportivos y ropa de gimnasio con estética **old-school de culturismo**

![Status](https://img.shields.io/badge/status-active-success.svg)
![Python](https://img.shields.io/badge/python-3.8+-blue.svg)
![Flask](https://img.shields.io/badge/flask-3.0.0-green.svg)
![License](https://img.shields.io/badge/license-MIT-blue.svg)

---

## 📋 Tabla de Contenidos

- [Características](#-características)
- [Demo](#-demo)
- [Tecnologías](#️-tecnologías)
- [Instalación Rápida](#-instalación-rápida)
- [Documentación](#-documentación)
- [Estructura del Proyecto](#-estructura-del-proyecto)
- [Configuración](#️-configuración)
- [Uso](#-uso)
- [Roadmap](#-roadmap)
- [Contribuir](#-contribuir)
- [Licencia](#-licencia)

---

## ✨ Características

### 🎨 Diseño
- ✅ Estética **old-school de culturismo** (negro, gris, rojo)
- ✅ Diseño **responsive** (móvil, tablet, desktop)
- ✅ Animaciones suaves y profesionales
- ✅ Interfaz intuitiva y moderna
- ✅ Tipografías bold y agresivas

### 🛒 Funcionalidades
- ✅ Catálogo de productos con filtros
- ✅ Búsqueda en tiempo real
- ✅ Carrito de compras persistente (localStorage)
- ✅ Sistema de checkout completo
- ✅ Integración con MercadoPago
- ✅ Descuento por transferencia bancaria (10%)
- ✅ Envío gratis sobre $3000
- ✅ Gestión de órdenes

### 📦 Productos
- 💪 Suplementos (Proteínas, Pre-entreno, Creatina, Aminoácidos)
- 👕 Ropa deportiva (Remeras, Shorts, Musculosas)
- 🏋️ Implementos (Straps, Cinturones, Shakers)

### 🔧 Técnicas
- ✅ API REST con Flask
- ✅ Base de datos SQLite (fácil migración a PostgreSQL)
- ✅ JavaScript Vanilla (sin frameworks)
- ✅ CSS moderno con variables
- ✅ Código limpio y documentado

---

## 🎥 Demo

### Capturas de Pantalla

**Página Principal**
```
┌─────────────────────────────────────┐
│  ZETA SUPPLEMENTS                   │
│  OLD SCHOOL BODYBUILDING            │
│                                     │
│  NO PAIN, NO GAIN                   │
│  CONSTRUYE TU LEGADO                │
│                                     │
│  [VER PRODUCTOS] [OFERTAS]          │
└─────────────────────────────────────┘
```

**Catálogo de Productos**
- Grid responsive de productos
- Filtros por categoría
- Ordenamiento por precio/nombre
- Badges de descuento

**Carrito de Compras**
- Sidebar deslizante
- Modificar cantidades
- Cálculo automático de totales
- Checkout integrado

---

## 🛠️ Tecnologías

### Backend
- **Python 3.8+** - Lenguaje de programación
- **Flask 3.0.0** - Framework web
- **SQLAlchemy 2.0.23** - ORM para base de datos
- **Flask-CORS 4.0.0** - Manejo de CORS
- **MercadoPago SDK** - Integración de pagos

### Frontend
- **HTML5** - Estructura
- **CSS3** - Estilos (Variables CSS, Grid, Flexbox)
- **JavaScript ES6+** - Funcionalidad (Vanilla JS)
- **Google Fonts** - Tipografías (Bebas Neue, Oswald, Roboto)

### Base de Datos
- **SQLite** - Base de datos (desarrollo)
- Fácil migración a **PostgreSQL** (producción)

### Herramientas
- **Git** - Control de versiones
- **VSCode** - Editor recomendado
- **Python venv** - Entorno virtual

---

## 🚀 Instalación Rápida

### Opción 1: Script Automático (Recomendado)

**Windows:**
```bash
# Doble click en start.bat
start.bat
```

**Linux/Mac:**
```bash
chmod +x start.sh
./start.sh
```

### Opción 2: Manual

```bash
# 1. Clonar repositorio
git clone https://github.com/tu-usuario/zeta-supplements.git
cd zeta-supplements

# 2. Crear entorno virtual
python -m venv venv

# 3. Activar entorno virtual
# Windows:
venv\Scripts\activate
# Linux/Mac:
source venv/bin/activate

# 4. Instalar dependencias
pip install -r requirements.txt

# 5. Inicializar base de datos
python database/init_db.py

# 6. Iniciar servidor
python backend/app.py
```

### 🌐 Acceder a la Aplicación

Abre tu navegador en: **http://localhost:5000**

---

## 📚 Documentación

- **[INSTALACION.md](INSTALACION.md)** - Guía detallada de instalación
- **[IMAGENES.md](IMAGENES.md)** - Guía para agregar imágenes de productos
- **[API.md](API.md)** - Documentación de la API REST *(próximamente)*

---

## 📁 Estructura del Proyecto

```
zeta-supplements/
│
├── backend/                    # Backend Flask
│   ├── app.py                 # Aplicación principal
│   ├── config.py              # Configuración
│   ├── models.py              # Modelos de base de datos
│   └── routes.py              # Rutas de la API
│
├── frontend/                   # Frontend
│   ├── index.html             # Página principal
│   ├── css/
│   │   └── styles.css         # Estilos globales
│   └── js/
│       ├── main.js            # JavaScript principal
│       ├── productos.js       # Gestión de productos
│       └── carrito.js         # Carrito de compras
│
├── database/                   # Base de datos
│   ├── init_db.py             # Script de inicialización
│   └── zeta_supplements.db    # Base de datos SQLite
│
├── static/                     # Archivos estáticos
│   └── images/                # Imágenes
│       ├── placeholder.jpg    # Imagen por defecto
│       └── products/          # Imágenes de productos
│
├── .env.example               # Ejemplo de variables de entorno
├── .gitignore                 # Archivos ignorados por Git
├── requirements.txt           # Dependencias Python
├── start.bat                  # Script de inicio (Windows)
├── start.sh                   # Script de inicio (Linux/Mac)
├── INSTALACION.md            # Guía de instalación
├── IMAGENES.md               # Guía de imágenes
└── README.md                 # Este archivo
```

---

## ⚙️ Configuración

### Variables de Entorno

Crea un archivo `.env` basado en `.env.example`:

```env
# Flask
SECRET_KEY=tu-clave-secreta-aqui
DEBUG=True

# Base de Datos
DATABASE_URL=sqlite:///database/zeta_supplements.db

# MercadoPago
MERCADOPAGO_ACCESS_TOKEN=tu_access_token
MERCADOPAGO_PUBLIC_KEY=tu_public_key

# Tienda
STORE_NAME=ZETA SUPPLEMENTS
STORE_EMAIL=contacto@zetasupplements.com
STORE_PHONE=+598 XX XXX XXX
```

### Configuración de MercadoPago

1. Crear cuenta en [MercadoPago Uruguay](https://www.mercadopago.com.uy/developers)
2. Obtener credenciales en "Tus integraciones" → "Credenciales"
3. Agregar `Access Token` y `Public Key` al archivo `.env`

---

## 💻 Uso

### Agregar Productos

Edita `database/init_db.py` y agrega productos al array:

```python
Product(
    name='Nombre del Producto',
    description='Descripción detallada',
    price=1500,
    category='proteinas',  # proteinas, pre_entreno, creatina, etc.
    stock=20,
    image_url='/static/images/products/producto.jpg',
    is_featured=True,
    discount_percentage=10
)
```

Luego ejecuta:
```bash
python database/init_db.py
```

### API Endpoints

```
GET  /api/products              # Obtener todos los productos
GET  /api/products?category=X   # Filtrar por categoría
GET  /api/products?featured=true # Productos destacados
GET  /api/products/:id          # Obtener producto específico
GET  /api/categories            # Obtener categorías
POST /api/orders                # Crear orden
GET  /api/orders/:number        # Obtener orden
GET  /api/config                # Configuración de la tienda
```

### Personalización

**Cambiar colores:**
Edita `frontend/css/styles.css`:
```css
:root {
    --color-primary: #dc2626;      /* Rojo principal */
    --color-bg-dark: #0a0a0a;      /* Fondo oscuro */
    --color-text: #ffffff;         /* Texto */
}
```

**Cambiar nombre:**
Edita `backend/config.py`:
```python
STORE_NAME = "TU NOMBRE AQUI"
```

---

## 🗺️ Roadmap

### Versión 1.0 (Actual) ✅
- [x] Diseño old-school completo
- [x] Catálogo de productos
- [x] Carrito de compras
- [x] Sistema de checkout
- [x] Integración MercadoPago
- [x] Responsive design

### Versión 1.1 (Próximamente) 🚧
- [ ] Panel de administración
- [ ] Gestión de inventario
- [ ] Sistema de usuarios/login
- [ ] Historial de pedidos
- [ ] Cupones de descuento
- [ ] Newsletter

### Versión 2.0 (Futuro) 🔮
- [ ] Migración a PostgreSQL
- [ ] Sistema de reviews
- [ ] Wishlist
- [ ] Comparador de productos
- [ ] Chat en vivo
- [ ] App móvil (React Native)
- [ ] Integración con redes sociales
- [ ] Blog de contenido

---

## 🤝 Contribuir

Las contribuciones son bienvenidas! Si quieres mejorar el proyecto:

1. Fork el repositorio
2. Crea una rama (`git checkout -b feature/mejora`)
3. Commit tus cambios (`git commit -am 'Agrega nueva funcionalidad'`)
4. Push a la rama (`git push origin feature/mejora`)
5. Abre un Pull Request

---

## 📝 Licencia

Este proyecto está bajo la Licencia MIT. Ver archivo `LICENSE` para más detalles.

---

## 👨‍💻 Autor

**ZETA SUPPLEMENTS**
- Email: contacto@zetasupplements.com
- Ubicación: Montevideo, Uruguay

---

## 🙏 Agradecimientos

- Inspiración: Cultura old-school del culturismo
- Comunidad: Desarrolladores de Flask y Python
- Diseño: Estética minimalista y agresiva del bodybuilding clásico

---

## 📞 Soporte

¿Necesitas ayuda? 

- 📧 Email: contacto@zetasupplements.com
- 📱 WhatsApp: +598 XX XXX XXX
- 📖 Documentación: Ver archivos `.md` en el repositorio

---

<div align="center">

**ZETA SUPPLEMENTS**

*OLD SCHOOL BODYBUILDING SINCE 2024*

💪 NO PAIN, NO GAIN 💪

Made with 🔥 in Uruguay

</div>
