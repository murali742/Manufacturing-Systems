from flask import Blueprint, request, jsonify
from db import get_connection

units_bp = Blueprint("units", __name__)

@units_bp.route("/units", methods=["GET"])
def get_units():
    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute("SELECT * FROM units")
    rows = cursor.fetchall()

    data = []
    for row in rows:
        data.append({
            "id": row.id,
            "name": row.name,
            "symbol": row.symbol,
            "description": row.description
        })

    conn.close()
    return jsonify(data)

@units_bp.route("/units", methods=["POST"])
def add_unit():
    data = request.json

    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute(
        "INSERT INTO units (name, symbol, description) VALUES (?, ?, ?)",
        data["name"],
        data["symbol"],
        data.get("description", "")
    )

    conn.commit()
    conn.close()

    return jsonify({"message": "Unit added successfully"})

@units_bp.route("/units/<int:id>", methods=["PUT"])
def update_unit(id):
    data = request.json

    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute(
        "UPDATE units SET name=?, symbol=?, description=? WHERE id=?",
        data["name"],
        data["symbol"],
        data.get("description", ""),
        id
    )

    conn.commit()
    conn.close()

    return jsonify({"message": "Unit updated successfully"})

@units_bp.route("/units/<int:id>", methods=["DELETE"])
def delete_unit(id):
    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute("DELETE FROM units WHERE id=?", id)

    conn.commit()
    conn.close()

    return jsonify({"message": "Unit deleted successfully"})