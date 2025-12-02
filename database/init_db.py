import sys
import os
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from backend.models import Base, Product, Category
from backend.config import Config

def init_database():
    """Inicializa la base de datos y crea tablas"""
    
    # Crear directorio de base de datos si no existe
    db_dir = os.path.join(os.path.dirname(__file__))
    os.makedirs(db_dir, exist_ok=True)
    
    # Crear engine y tablas
    engine = create_engine('sqlite:///database/zeta_supplements.db')
    Base.metadata.create_all(engine)
    
    # Crear sesión
    Session = sessionmaker(bind=engine)
    session = Session()
    
    # Limpiar datos existentes
    session.query(Product).delete()
    session.query(Category).delete()
    
    # Crear categorías
    categories = [
        Category(name='Proteínas', slug='proteinas', description='Proteínas de suero y veganas', icon='💪', is_active=True),
        Category(name='Pre-Entreno', slug='pre_entreno', description='Energía y fuerza para tus entrenamientos', icon='⚡', is_active=True),
        Category(name='Creatina', slug='creatina', description='Aumenta tu fuerza y masa muscular', icon='🔥', is_active=True),
        Category(name='Aminoácidos', slug='aminoacidos', description='BCAAs y aminoácidos esenciales', icon='🧬', is_active=True),
        Category(name='Ropa Deportiva', slug='ropa', description='Ropa de entrenamiento de alta calidad', icon='👕', is_active=True),
        Category(name='Implementos', slug='implementos', description='Accesorios para el gimnasio', icon='🏋️', is_active=True),
    ]
    
    for category in categories:
        session.add(category)
    
    # Crear productos de ejemplo
    products = [
        # PROTEÍNAS
        Product(
            name='Whey Protein Isolate 2kg',
            description='Proteína de suero aislada de máxima pureza. 90% de proteína por porción. Ideal para ganar masa muscular magra. Sabor chocolate.',
            price=2800,
            category='proteinas',
            stock=15,
            image_url='/static/images/products/whey-isolate.jpg',
            is_featured=True,
            is_available=True,
            discount_percentage=10
        ),
        Product(
            name='Whey Protein Concentrate 1kg',
            description='Proteína de suero concentrada de alta calidad. 80% de proteína. Excelente relación calidad-precio. Sabor vainilla.',
            price=1500,
            category='proteinas',
            stock=25,
            image_url='/static/images/products/whey-concentrate.jpg',
            is_featured=True,
            is_available=True,
            discount_percentage=0
        ),
        Product(
            name='Caseína Micelar 1kg',
            description='Proteína de absorción lenta ideal para antes de dormir. Mantiene tus músculos alimentados toda la noche.',
            price=1800,
            category='proteinas',
            stock=10,
            image_url='/static/images/products/casein.jpg',
            is_featured=False,
            is_available=True,
            discount_percentage=0
        ),
        
        # PRE-ENTRENO
        Product(
            name='Pre-Workout Extreme 300g',
            description='Pre-entreno de alta intensidad con cafeína, beta-alanina y citrulina. Energía explosiva para tus entrenamientos más duros.',
            price=1600,
            category='pre_entreno',
            stock=20,
            image_url='/static/images/products/pre-workout.jpg',
            is_featured=True,
            is_available=True,
            discount_percentage=15
        ),
        Product(
            name='Cafeína 200mg - 100 cápsulas',
            description='Cafeína pura en cápsulas. Aumenta tu energía y concentración. 200mg por cápsula.',
            price=800,
            category='pre_entreno',
            stock=30,
            image_url='/static/images/products/caffeine.jpg',
            is_featured=False,
            is_available=True,
            discount_percentage=0
        ),
        
        # CREATINA
        Product(
            name='Creatina Monohidrato 300g',
            description='Creatina monohidrato micronizada de máxima pureza. Aumenta fuerza y masa muscular. Sin sabor.',
            price=1200,
            category='creatina',
            stock=35,
            image_url='/static/images/products/creatine.jpg',
            is_featured=True,
            is_available=True,
            discount_percentage=0
        ),
        Product(
            name='Creatina HCL 120 cápsulas',
            description='Creatina HCL de alta absorción. Sin retención de líquidos. Más efectiva que la monohidrato.',
            price=1800,
            category='creatina',
            stock=15,
            image_url='/static/images/products/creatine-hcl.jpg',
            is_featured=False,
            is_available=True,
            discount_percentage=0
        ),
        
        # AMINOÁCIDOS
        Product(
            name='BCAA 2:1:1 - 300g',
            description='Aminoácidos de cadena ramificada en proporción 2:1:1. Recuperación muscular y anti-catabólico. Sabor frutas tropicales.',
            price=1400,
            category='aminoacidos',
            stock=20,
            image_url='/static/images/products/bcaa.jpg',
            is_featured=False,
            is_available=True,
            discount_percentage=0
        ),
        Product(
            name='Glutamina 300g',
            description='L-Glutamina pura. Mejora la recuperación y fortalece el sistema inmune. Sin sabor.',
            price=1100,
            category='aminoacidos',
            stock=18,
            image_url='/static/images/products/glutamine.jpg',
            is_featured=False,
            is_available=True,
            discount_percentage=0
        ),
        
        # ROPA
        Product(
            name='Remera Oversize Old School',
            description='Remera oversize 100% algodón. Diseño old-school de culturismo. Colores: negro, gris, rojo. Tallas: M, L, XL.',
            price=1200,
            category='ropa',
            stock=40,
            image_url='/static/images/products/tshirt-oldschool.jpg',
            is_featured=True,
            is_available=True,
            discount_percentage=0
        ),
        Product(
            name='Short de Entrenamiento',
            description='Short deportivo de secado rápido. Ideal para entrenamientos intensos. Colores: negro, gris.',
            price=1500,
            category='ropa',
            stock=30,
            image_url='/static/images/products/shorts.jpg',
            is_featured=False,
            is_available=True,
            discount_percentage=0
        ),
        Product(
            name='Musculosa Stringer',
            description='Musculosa stringer para mostrar tus ganancias. 100% algodón. Diseño minimalista.',
            price=900,
            category='ropa',
            stock=35,
            image_url='/static/images/products/stringer.jpg',
            is_featured=False,
            is_available=True,
            discount_percentage=0
        ),
        
        # IMPLEMENTOS
        Product(
            name='Straps de Levantamiento',
            description='Straps profesionales para levantamiento de peso. Material resistente y duradero.',
            price=600,
            category='implementos',
            stock=25,
            image_url='/static/images/products/straps.jpg',
            is_featured=False,
            is_available=True,
            discount_percentage=0
        ),
        Product(
            name='Cinturón de Fuerza',
            description='Cinturón de levantamiento profesional. Soporte lumbar para levantamientos pesados. Tallas: M, L, XL.',
            price=2500,
            category='implementos',
            stock=12,
            image_url='/static/images/products/belt.jpg',
            is_featured=False,
            is_available=True,
            discount_percentage=0
        ),
        Product(
            name='Shaker 700ml',
            description='Shaker con compartimento para suplementos. Libre de BPA. Diseño ZETA exclusivo.',
            price=400,
            category='implementos',
            stock=50,
            image_url='/static/images/products/shaker.jpg',
            is_featured=False,
            is_available=True,
            discount_percentage=0
        ),
    ]
    
    for product in products:
        session.add(product)
    
    # Guardar cambios
    session.commit()
    
    print("✅ Base de datos inicializada correctamente")
    print(f"✅ {len(categories)} categorías creadas")
    print(f"✅ {len(products)} productos creados")
    
    session.close()

if __name__ == '__main__':
    init_database()
