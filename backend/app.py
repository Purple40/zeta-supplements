import sys
import os

# Agregar el directorio raíz al path
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from flask import Flask, send_from_directory, jsonify
from flask_cors import CORS
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker, scoped_session

# Importar desde el paquete backend
try:
    from backend.config import Config
    from backend.models import Base
    from backend.routes import api
except ImportError:
    # Si falla, intentar importación directa
    from config import Config
    from models import Base
    from routes import api

# Crear aplicación Flask
app = Flask(__name__, 
            static_folder='../frontend',
            static_url_path='')
app.config.from_object(Config)

# Habilitar CORS
CORS(app)

# Configurar base de datos
engine = create_engine(app.config['SQLALCHEMY_DATABASE_URI'])
db_session = scoped_session(sessionmaker(bind=engine))

# Crear tablas si no existen
Base.metadata.create_all(engine)

# Registrar blueprints
app.register_blueprint(api, url_prefix='/api')

# Cerrar sesión de BD al finalizar request
@app.teardown_appcontext
def shutdown_session(exception=None):
    db_session.remove()

# Rutas para servir el frontend
@app.route('/')
def index():
    """Página principal"""
    return send_from_directory(app.static_folder, 'index.html')

@app.route('/<path:path>')
def serve_static(path):
    """Servir archivos estáticos"""
    if os.path.exists(os.path.join(app.static_folder, path)):
        return send_from_directory(app.static_folder, path)
    else:
        # Si no existe el archivo, servir index.html (para SPA routing)
        return send_from_directory(app.static_folder, 'index.html')

# Manejo de errores
@app.errorhandler(404)
def not_found(error):
    return jsonify({
        'success': False,
        'error': 'Recurso no encontrado'
    }), 404

@app.errorhandler(500)
def internal_error(error):
    db_session.rollback()
    return jsonify({
        'success': False,
        'error': 'Error interno del servidor'
    }), 500

if __name__ == '__main__':
    print("🏋️  ZETA SUPPLEMENTS - Servidor iniciado")
    print("🌐 Accede a: http://localhost:5000")
    print("📦 API disponible en: http://localhost:5000/api")
    app.run(debug=Config.DEBUG, host='0.0.0.0', port=5000)
