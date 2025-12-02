from datetime import datetime
from sqlalchemy import create_engine, Column, Integer, String, Float, Text, DateTime, Boolean, ForeignKey
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import relationship, sessionmaker

Base = declarative_base()

class Product(Base):
    """Modelo de Producto"""
    __tablename__ = 'products'
    
    id = Column(Integer, primary_key=True)
    name = Column(String(200), nullable=False)
    description = Column(Text)
    price = Column(Float, nullable=False)
    category = Column(String(50), nullable=False)
    stock = Column(Integer, default=0)
    image_url = Column(String(500))
    is_featured = Column(Boolean, default=False)
    is_available = Column(Boolean, default=True)
    discount_percentage = Column(Float, default=0)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    
    def to_dict(self):
        """Convierte el producto a diccionario"""
        final_price = self.price * (1 - self.discount_percentage / 100)
        return {
            'id': self.id,
            'name': self.name,
            'description': self.description,
            'price': self.price,
            'final_price': round(final_price, 2),
            'category': self.category,
            'stock': self.stock,
            'image_url': self.image_url,
            'is_featured': self.is_featured,
            'is_available': self.is_available,
            'discount_percentage': self.discount_percentage,
            'created_at': self.created_at.isoformat() if self.created_at else None
        }


class Order(Base):
    """Modelo de Orden"""
    __tablename__ = 'orders'
    
    id = Column(Integer, primary_key=True)
    order_number = Column(String(50), unique=True, nullable=False)
    customer_name = Column(String(200), nullable=False)
    customer_email = Column(String(200), nullable=False)
    customer_phone = Column(String(50), nullable=False)
    shipping_address = Column(Text, nullable=False)
    shipping_city = Column(String(100), nullable=False)
    shipping_department = Column(String(100), nullable=False)
    total_amount = Column(Float, nullable=False)
    shipping_cost = Column(Float, default=0)
    discount_amount = Column(Float, default=0)
    payment_method = Column(String(50), nullable=False)  # mercadopago, transferencia
    payment_status = Column(String(50), default='pending')  # pending, approved, rejected
    order_status = Column(String(50), default='pending')  # pending, processing, shipped, delivered, cancelled
    notes = Column(Text)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    
    items = relationship('OrderItem', back_populates='order', cascade='all, delete-orphan')
    
    def to_dict(self):
        """Convierte la orden a diccionario"""
        return {
            'id': self.id,
            'order_number': self.order_number,
            'customer_name': self.customer_name,
            'customer_email': self.customer_email,
            'customer_phone': self.customer_phone,
            'shipping_address': self.shipping_address,
            'shipping_city': self.shipping_city,
            'shipping_department': self.shipping_department,
            'total_amount': self.total_amount,
            'shipping_cost': self.shipping_cost,
            'discount_amount': self.discount_amount,
            'payment_method': self.payment_method,
            'payment_status': self.payment_status,
            'order_status': self.order_status,
            'notes': self.notes,
            'items': [item.to_dict() for item in self.items],
            'created_at': self.created_at.isoformat() if self.created_at else None
        }


class OrderItem(Base):
    """Modelo de Item de Orden"""
    __tablename__ = 'order_items'
    
    id = Column(Integer, primary_key=True)
    order_id = Column(Integer, ForeignKey('orders.id'), nullable=False)
    product_id = Column(Integer, ForeignKey('products.id'), nullable=False)
    product_name = Column(String(200), nullable=False)
    quantity = Column(Integer, nullable=False)
    unit_price = Column(Float, nullable=False)
    subtotal = Column(Float, nullable=False)
    
    order = relationship('Order', back_populates='items')
    product = relationship('Product')
    
    def to_dict(self):
        """Convierte el item a diccionario"""
        return {
            'id': self.id,
            'product_id': self.product_id,
            'product_name': self.product_name,
            'quantity': self.quantity,
            'unit_price': self.unit_price,
            'subtotal': self.subtotal
        }


class Category(Base):
    """Modelo de Categoría"""
    __tablename__ = 'categories'
    
    id = Column(Integer, primary_key=True)
    name = Column(String(100), unique=True, nullable=False)
    slug = Column(String(100), unique=True, nullable=False)
    description = Column(Text)
    icon = Column(String(50))
    is_active = Column(Boolean, default=True)
    
    def to_dict(self):
        """Convierte la categoría a diccionario"""
        return {
            'id': self.id,
            'name': self.name,
            'slug': self.slug,
            'description': self.description,
            'icon': self.icon,
            'is_active': self.is_active
        }
