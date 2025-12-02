from flask import Blueprint, jsonify, request
import random
import string
from datetime import datetime

# Importar modelos y config
try:
    from backend.models import Product, Order, OrderItem, Category
    from backend.config import Config
except ImportError:
    from models import Product, Order, OrderItem, Category
    from config import Config

api = Blueprint('api', __name__)

def generate_order_number():
    """Genera un número de orden único"""
    timestamp = datetime.now().strftime('%Y%m%d')
    random_str = ''.join(random.choices(string.ascii_uppercase + string.digits, k=6))
    return f"ZETA-{timestamp}-{random_str}"


@api.route('/products', methods=['GET'])
def get_products():
    """Obtiene todos los productos o filtra por categoría"""
    try:
        # Importar db_session de forma dinámica para evitar imports circulares
        import sys
        if 'backend.app' in sys.modules:
            from backend.app import db_session
        else:
            from app import db_session
        
        category = request.args.get('category')
        featured = request.args.get('featured')
        search = request.args.get('search')
        
        query = db_session.query(Product).filter(Product.is_available == True)
        
        if category:
            query = query.filter(Product.category == category)
        
        if featured:
            query = query.filter(Product.is_featured == True)
        
        if search:
            search_term = f"%{search}%"
            query = query.filter(Product.name.ilike(search_term) | Product.description.ilike(search_term))
        
        products = query.all()
        
        return jsonify({
            'success': True,
            'products': [product.to_dict() for product in products],
            'count': len(products)
        })
    
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500


@api.route('/products/<int:product_id>', methods=['GET'])
def get_product(product_id):
    """Obtiene un producto específico por ID"""
    try:
        import sys
        if 'backend.app' in sys.modules:
            from backend.app import db_session
        else:
            from app import db_session
        
        product = db_session.query(Product).filter(Product.id == product_id).first()
        
        if not product:
            return jsonify({
                'success': False,
                'error': 'Producto no encontrado'
            }), 404
        
        return jsonify({
            'success': True,
            'product': product.to_dict()
        })
    
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500


@api.route('/categories', methods=['GET'])
def get_categories():
    """Obtiene todas las categorías activas"""
    try:
        import sys
        if 'backend.app' in sys.modules:
            from backend.app import db_session
        else:
            from app import db_session
        
        categories = db_session.query(Category).filter(Category.is_active == True).all()
        
        return jsonify({
            'success': True,
            'categories': [category.to_dict() for category in categories]
        })
    
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500


@api.route('/orders', methods=['POST'])
def create_order():
    """Crea una nueva orden"""
    try:
        import sys
        if 'backend.app' in sys.modules:
            from backend.app import db_session
        else:
            from app import db_session
        
        data = request.get_json()
        
        # Validar datos requeridos
        required_fields = ['customer_name', 'customer_email', 'customer_phone', 
                          'shipping_address', 'shipping_city', 'shipping_department',
                          'payment_method', 'items']
        
        for field in required_fields:
            if field not in data:
                return jsonify({
                    'success': False,
                    'error': f'Campo requerido: {field}'
                }), 400
        
        # Calcular totales
        subtotal = 0
        order_items = []
        
        for item in data['items']:
            product = db_session.query(Product).filter(Product.id == item['product_id']).first()
            
            if not product:
                return jsonify({
                    'success': False,
                    'error': f'Producto no encontrado: {item["product_id"]}'
                }), 404
            
            if not product.is_available:
                return jsonify({
                    'success': False,
                    'error': f'Producto no disponible: {product.name}'
                }), 400
            
            # Calcular precio final con descuento
            final_price = product.price * (1 - product.discount_percentage / 100)
            item_subtotal = final_price * item['quantity']
            subtotal += item_subtotal
            
            order_items.append({
                'product_id': product.id,
                'product_name': product.name,
                'quantity': item['quantity'],
                'unit_price': final_price,
                'subtotal': item_subtotal
            })
        
        # Calcular envío
        shipping_cost = 0 if subtotal >= Config.FREE_SHIPPING_THRESHOLD else Config.SHIPPING_COST
        
        # Calcular descuento por transferencia
        discount_amount = 0
        if data['payment_method'] == 'transferencia':
            discount_amount = subtotal * Config.TRANSFER_DISCOUNT
        
        # Total final
        total_amount = subtotal + shipping_cost - discount_amount
        
        # Crear orden
        order = Order(
            order_number=generate_order_number(),
            customer_name=data['customer_name'],
            customer_email=data['customer_email'],
            customer_phone=data['customer_phone'],
            shipping_address=data['shipping_address'],
            shipping_city=data['shipping_city'],
            shipping_department=data['shipping_department'],
            total_amount=total_amount,
            shipping_cost=shipping_cost,
            discount_amount=discount_amount,
            payment_method=data['payment_method'],
            payment_status='pending',
            order_status='pending',
            notes=data.get('notes', '')
        )
        
        db_session.add(order)
        db_session.flush()
        
        # Crear items de la orden
        for item_data in order_items:
            order_item = OrderItem(
                order_id=order.id,
                product_id=item_data['product_id'],
                product_name=item_data['product_name'],
                quantity=item_data['quantity'],
                unit_price=item_data['unit_price'],
                subtotal=item_data['subtotal']
            )
            db_session.add(order_item)
        
        db_session.commit()
        
        return jsonify({
            'success': True,
            'order': order.to_dict(),
            'message': 'Orden creada exitosamente'
        }), 201
    
    except Exception as e:
        db_session.rollback()
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500


@api.route('/orders/<order_number>', methods=['GET'])
def get_order(order_number):
    """Obtiene una orden por su número"""
    try:
        import sys
        if 'backend.app' in sys.modules:
            from backend.app import db_session
        else:
            from app import db_session
        
        order = db_session.query(Order).filter(Order.order_number == order_number).first()
        
        if not order:
            return jsonify({
                'success': False,
                'error': 'Orden no encontrada'
            }), 404
        
        return jsonify({
            'success': True,
            'order': order.to_dict()
        })
    
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500


@api.route('/config', methods=['GET'])
def get_config():
    """Obtiene la configuración de la tienda"""
    return jsonify({
        'success': True,
        'config': {
            'store_name': Config.STORE_NAME,
            'store_email': Config.STORE_EMAIL,
            'store_phone': Config.STORE_PHONE,
            'shipping_cost': Config.SHIPPING_COST,
            'free_shipping_threshold': Config.FREE_SHIPPING_THRESHOLD,
            'transfer_discount': Config.TRANSFER_DISCOUNT,
            'categories': Config.CATEGORIES
        }
    })
