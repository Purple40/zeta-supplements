#!/bin/bash

echo "========================================"
echo "  ZETA SUPPLEMENTS - Inicio Rápido"
echo "========================================"
echo ""

# Verificar si existe el entorno virtual
if [ ! -d "venv" ]; then
    echo "[1/4] Creando entorno virtual..."
    python3 -m venv venv
    echo ""
fi

# Activar entorno virtual
echo "[2/4] Activando entorno virtual..."
source venv/bin/activate
echo ""

# Instalar dependencias
echo "[3/4] Instalando dependencias..."
pip install -r requirements.txt
echo ""

# Inicializar base de datos
echo "[4/4] Inicializando base de datos..."
python database/init_db.py
echo ""

echo "========================================"
echo "  Iniciando servidor..."
echo "========================================"
echo ""
echo "  Accede a: http://localhost:5000"
echo "  Presiona Ctrl+C para detener"
echo ""

# Iniciar servidor
python backend/app.py
