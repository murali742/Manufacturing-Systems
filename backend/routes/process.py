from flask import Blueprint, request, jsonify
from db import get_connection

process_bp = Blueprint('process_bp', __name__)

@process_bp.route('/processes', methods=['GET'])
def get_processes():
    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute("SELECT * FROM processes")
    rows = cursor.fetchall()

    result = []
    for row in rows:
        result.append({
            "id": row[0],
            "name": row[1],
            "description": row[2],
            "category": row[3]
        })

    conn.close()
    return jsonify(result)

@process_bp.route('/processes', methods=['POST'])
def add_process():
    data = request.json

    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute(
        "INSERT INTO processes (name, description, category) VALUES (?, ?, ?)",
        (data['name'], data.get('description', ''), data.get('category', ''))
    )

    conn.commit()
    conn.close()

    return jsonify({"message": "Process added"})

@process_bp.route('/processes/<int:id>', methods=['PUT'])
def update_process(id):
    data = request.json

    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute(
        "UPDATE processes SET name=?, description=?, category=? WHERE id=?",
        (data['name'], data.get('description', ''), data.get('category', ''), id)
    )

    conn.commit()
    conn.close()

    return jsonify({"message": "Process updated"})

@process_bp.route('/processes/<int:id>', methods=['DELETE'])
def delete_process(id):
    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute("DELETE FROM processes WHERE id=?", (id,))

    conn.commit()
    conn.close()

    return jsonify({"message": "Process deleted"})