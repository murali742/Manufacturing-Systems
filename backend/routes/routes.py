from flask import Blueprint, request, jsonify
from db import get_connection

routes_bp = Blueprint('routes_bp', __name__)

@routes_bp.route('/routes', methods=['GET'])
def get_routes():
    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute("SELECT * FROM routes")
    rows = cursor.fetchall()

    result = []
    for row in rows:
        result.append({
            "id": row[0],
            "name": row[1],
            "description": row[2],
            "steps": row[3]
        })

    conn.close()
    return jsonify(result)

@routes_bp.route('/routes', methods=['POST'])
def add_route():
    data = request.json

    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute(
        "INSERT INTO routes (name, description, steps) VALUES (?, ?, ?)",
        (data['name'], data.get('description', ''), data.get('steps', ''))
    )

    conn.commit()
    conn.close()

    return jsonify({"message": "Route added"})

@routes_bp.route('/routes/<int:id>', methods=['PUT'])
def update_route(id):
    data = request.json

    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute(
        "UPDATE routes SET name=?, description=?, steps=? WHERE id=?",
        (data['name'], data.get('description', ''), data.get('steps', ''), id)
    )

    conn.commit()
    conn.close()

    return jsonify({"message": "Route updated"})

@routes_bp.route('/routes/<int:id>', methods=['DELETE'])
def delete_route(id):
    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute("DELETE FROM routes WHERE id=?", (id,))

    conn.commit()
    conn.close()

    return jsonify({"message": "Route deleted"})