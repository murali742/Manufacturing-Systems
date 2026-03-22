from flask import Blueprint, request, jsonify
from db import get_connection

shifts_bp = Blueprint("shifts", __name__)

@shifts_bp.route("/shifts", methods=["GET"])
def get_shifts():
    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute("SELECT * FROM shifts")
    rows = cursor.fetchall()

    data = []
    for row in rows:
        data.append({
            "id": row.id,
            "name": row.name,
            "start_time": str(row.start_time),
            "end_time": str(row.end_time)
        })

    conn.close()
    return jsonify(data)

@shifts_bp.route("/shifts", methods=["POST"])
def add_shift():
    data = request.json

    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute(
        "INSERT INTO shifts (name, start_time, end_time) VALUES (?, ?, ?)",
        data["name"],
        data["start_time"],
        data["end_time"]
    )

    conn.commit()
    conn.close()

    return jsonify({"message": "Shift added"})

@shifts_bp.route("/shifts/<int:id>", methods=["PUT"])
def update_shift(id):
    data = request.json

    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute(
        "UPDATE shifts SET name=?, start_time=?, end_time=? WHERE id=?",
        data["name"],
        data["start_time"],
        data["end_time"],
        id
    )

    conn.commit()
    conn.close()

    return jsonify({"message": "Shift updated"})

@shifts_bp.route("/shifts/<int:id>", methods=["DELETE"])
def delete_shift(id):
    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute("DELETE FROM shifts WHERE id=?", id)

    conn.commit()
    conn.close()

    return jsonify({"message": "Shift deleted"})