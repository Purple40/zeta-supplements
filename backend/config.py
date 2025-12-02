import os
from dotenv import load_dotenv

load_dotenv()

class Config:
    """Configuración de la aplicación"""
    
    # Flask
    SECRET_KEY = os.getenv('SECRET_KEY', 'zeta-supplements-secret-key-2024')
    DEBUG = os.getenv('DEBUG', 'True') == 'True'
    
    # Base de datos
    SQLALCHEMY_DATABASE_URI = os.getenv('DATABASE_URL', 'sqlite:///database/zeta_supplements.db')
    SQLALCHEMY_TRACK_MODIFICATIONS = False
    
    # MercadoPago
    MERCADOPAGO_ACCESS_TOKEN = os.getenv('MERCADOPAGO_ACCESS_TOKEN', '')
    MERCADOPAGO_PUBLIC_KEY = os.getenv('MERCADOPAGO_PUBLIC_KEY', '')
    
    # Configuración de la tienda
    STORE_NAME = "ZETA SUPPLEMENTS"
    STORE_EMAIL = "contacto@zetasupplements.com"
    STORE_PHONE = "+598 XX XXX XXX"
    
    # Descuentos
    TRANSFER_DISCOUNT = 0.10  # 10% descuento por transferencia
    
    # Envío
    SHIPPING_COST = 200  # Costo de envío en pesos uruguayos
    FREE_SHIPPING_THRESHOLD = 3000  # Envío gratis sobre este monto
    
    # Categorías de productos
    CATEGORIES = {
        'suplementos': 'Suplementos',
        'proteinas': 'Proteínas',
        'pre_entreno': 'Pre-Entreno',
        'creatina': 'Creatina',
        'aminoacidos': 'Aminoácidos',
        'ropa': 'Ropa Deportiva',
        'implementos': 'Implementos'
    }
