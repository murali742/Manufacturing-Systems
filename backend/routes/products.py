from flask import Blueprint, request, jsonify
from db import get_connection

products_bp = Blueprint('products_bp', __name__)

@products_bp.route('/products', methods=['GET'])
def get_products():
    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute("SELECT * FROM products")
    rows = cursor.fetchall()

    result = []
    for row in rows:
        result.append({
            "id": row[0],
            "name": row[1],
            "description": row[2],
            "route": row[3],
            "unit": row[4]
        })

    conn.close()
    return jsonify(result)

@products_bp.route('/products', methods=['POST'])
def add_product():
    data = request.json

    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute(
        "INSERT INTO products (name, description, route, unit) VALUES (?, ?, ?, ?)",
        (data['name'], data.get('description', ''), data.get('route', ''), data.get('unit', ''))
    )

    conn.commit()
    conn.close()

    return jsonify({"message": "Product added"})

@products_bp.route('/products/<int:id>', methods=['PUT'])
def update_product(id):
    data = request.json

    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute(
        "UPDATE products SET name=?, description=?, route=?, unit=? WHERE id=?",
        (data['name'], data.get('description', ''), data.get('route', ''), data.get('unit', ''), id)
    )

    conn.commit()
    conn.close()

    return jsonify({"message": "Product updated"})

@products_bp.route('/products/<int:id>', methods=['DELETE'])
def delete_product(id):
    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute("DELETE FROM products WHERE id=?", (id,))

    conn.commit()
    conn.close()

    return jsonify({"message": "Product deleted"})