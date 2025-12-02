pip insta# 📸 Guía de Imágenes - ZETA SUPPLEMENTS

## 📁 Estructura de Carpetas

```
static/
└── images/
    ├── placeholder.jpg          # Imagen por defecto
    ├── logo.png                 # Logo de la tienda
    └── products/                # Imágenes de productos
        ├── whey-isolate.jpg
        ├── whey-concentrate.jpg
        ├── casein.jpg
        ├── pre-workout.jpg
        ├── caffeine.jpg
        ├── creatine.jpg
        ├── creatine-hcl.jpg
        ├── bcaa.jpg
        ├── glutamine.jpg
        ├── tshirt-oldschool.jpg
        ├── shorts.jpg
        ├── stringer.jpg
        ├── straps.jpg
        ├── belt.jpg
        └── shaker.jpg
```

## 🎨 Especificaciones de Imágenes

### Imágenes de Productos
- **Formato:** JPG o PNG
- **Tamaño recomendado:** 800x800px (cuadrado)
- **Peso máximo:** 500KB
- **Fondo:** Preferiblemente blanco o transparente
- **Calidad:** Alta resolución para zoom

### Logo
- **Formato:** PNG con transparencia
- **Tamaño:** 300x100px aproximadamente
- **Peso:** Menos de 100KB

### Placeholder
- **Formato:** JPG
- **Tamaño:** 400x400px
- **Contenido:** Logo o texto "ZETA SUPPLEMENTS"

## 🖼️ Cómo Agregar Imágenes

### 1. Crear las Carpetas

```bash
mkdir -p static/images/products
```

### 2. Agregar Imágenes de Productos

Coloca las imágenes en `static/images/products/` con los nombres exactos que aparecen en la base de datos.

### 3. Actualizar la Base de Datos

Si cambias los nombres de las imágenes, actualiza `database/init_db.py`:

```python
Product(
    name='Whey Protein Isolate 2kg',
    image_url='/static/images/products/whey-isolate.jpg',  # ← Actualizar aquí
    # ...
)
```

## 🎯 Dónde Conseguir Imágenes

### Opciones Gratuitas:
1. **Unsplash** - https://unsplash.com/s/photos/supplements
2. **Pexels** - https://www.pexels.com/search/protein/
3. **Pixabay** - https://pixabay.com/images/search/fitness/

### Opciones de Pago:
1. **Shutterstock** - https://www.shutterstock.com
2. **Adobe Stock** - https://stock.adobe.com
3. **iStock** - https://www.istockphoto.com

### Crear Tus Propias Imágenes:
1. Fotografía profesional de tus productos
2. Fondo blanco o negro
3. Buena iluminación
4. Múltiples ángulos

## 🛠️ Herramientas de Edición

### Online (Gratis):
- **Canva** - https://www.canva.com
- **Photopea** - https://www.photopea.com
- **Remove.bg** - Para quitar fondos

### Software:
- **GIMP** (Gratis) - https://www.gimp.org
- **Adobe Photoshop** (Pago)
- **Affinity Photo** (Pago único)

## 📝 Optimización de Imágenes

### Reducir Peso sin Perder Calidad:

1. **TinyPNG** - https://tinypng.com
   - Comprime JPG y PNG
   - Mantiene calidad visual
   - Gratis hasta 20 imágenes

2. **Squoosh** - https://squoosh.app
   - Herramienta de Google
   - Comparación lado a lado
   - Control total de compresión

3. **ImageOptim** (Mac) - https://imageoptim.com

### Comando de Línea (ImageMagick):
```bash
# Redimensionar a 800x800
convert input.jpg -resize 800x800 output.jpg

# Comprimir
convert input.jpg -quality 85 output.jpg
```

## 🎨 Estilo Visual Recomendado

Para mantener la estética **old-school de culturismo**:

### Colores:
- Blanco y negro con acentos rojos
- Alto contraste
- Sombras dramáticas

### Composición:
- Productos centrados
- Fondo minimalista
- Enfoque en el producto

### Filtros:
- Aumentar contraste
- Desaturar ligeramente
- Agregar viñeta sutil

## 📋 Checklist de Imágenes

- [ ] Crear carpeta `static/images/products/`
- [ ] Agregar placeholder.jpg
- [ ] Agregar logo.png
- [ ] Agregar imágenes de todos los productos
- [ ] Optimizar peso de imágenes (< 500KB)
- [ ] Verificar que los nombres coincidan con la BD
- [ ] Probar que se muestren correctamente
- [ ] Agregar imágenes alternativas para hover (opcional)

## 🚀 Imagen Placeholder Temporal

Mientras consigues las imágenes reales, puedes usar un generador de placeholders:

### Opción 1: Placeholder.com
```html
<img src="https://via.placeholder.com/800x800/1a1a1a/dc2626?text=ZETA+SUPPLEMENTS">
```

### Opción 2: DummyImage
```html
<img src="https://dummyimage.com/800x800/1a1a1a/dc2626&text=Producto">
```

### Opción 3: Crear SVG Simple
Crea un archivo `placeholder.svg`:
```svg
<svg width="800" height="800" xmlns="http://www.w3.org/2000/svg">
  <rect width="800" height="800" fill="#1a1a1a"/>
  <text x="400" y="400" font-family="Arial" font-size="48" 
        fill="#dc2626" text-anchor="middle" dominant-baseline="middle">
    ZETA SUPPLEMENTS
  </text>
</svg>
```

## 💡 Tips Profesionales

1. **Consistencia:** Usa el mismo estilo para todas las imágenes
2. **Formato:** JPG para fotos, PNG para logos con transparencia
3. **Nombres:** Usa nombres descriptivos sin espacios (usa guiones)
4. **Backup:** Guarda copias originales en alta resolución
5. **Versiones:** Considera tener versiones para móvil (más pequeñas)

## 🔄 Actualización Masiva

Si tienes muchas imágenes para actualizar:

```python
# Script para renombrar imágenes masivamente
import os

productos = {
    'whey_protein_isolate.jpg': 'whey-isolate.jpg',
    'whey_protein_concentrate.jpg': 'whey-concentrate.jpg',
    # ... más productos
}

for old_name, new_name in productos.items():
    os.rename(f'static/images/products/{old_name}', 
              f'static/images/products/{new_name}')
```

---

**Nota:** Las imágenes son cruciales para las ventas online. Invierte tiempo en conseguir o crear imágenes de calidad profesional.
