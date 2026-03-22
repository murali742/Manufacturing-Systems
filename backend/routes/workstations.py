from flask import Blueprint, request, jsonify
from db import get_connection

workstations_bp = Blueprint("workstations", __name__)

@workstations_bp.route("/workstations", methods=["GET"])
def get_workstations():

    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute("SELECT * FROM workstations")
    ws_rows = cursor.fetchall()

    data = []

    for ws in ws_rows:

        cursor.execute(
            "SELECT * FROM workstation_shifts WHERE workstation_id=?",
            ws.id
        )
        shifts = cursor.fetchall()

        shift_list = []

        for s in shifts:
            shift_list.append({
                "shift_name": s.shift_name,
                "start_time": str(s.start_time),
                "end_time": str(s.end_time)
            })

        data.append({
            "id": ws.id,
            "name": ws.name,
            "description": ws.description,
            "shifts": shift_list
        })

    conn.close()
    return jsonify(data)

@workstations_bp.route("/workstations", methods=["POST"])
def add_workstation():

    data = request.json

    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute(
        "INSERT INTO workstations (name, description) VALUES (?, ?)",
        data["name"],
        data.get("description", "")
    )

    conn.commit()

    cursor.execute("SELECT @@IDENTITY")
    ws_id = cursor.fetchone()[0]

    for s in data.get("shifts", []):
        cursor.execute(
            "INSERT INTO workstation_shifts (workstation_id, shift_name, start_time, end_time) VALUES (?, ?, ?, ?)",
            ws_id,
            s["shift_name"],
            s["start_time"],
            s["end_time"]
        )

    conn.commit()
    conn.close()

    return jsonify({"message": "Workstation added"})

@workstations_bp.route("/workstations/<int:id>", methods=["PUT"])
def update_workstation(id):

    data = request.json

    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute(
        "UPDATE workstations SET name=?, description=? WHERE id=?",
        data["name"],
        data.get("description", ""),
        id
    )

    cursor.execute("DELETE FROM workstation_shifts WHERE workstation_id=?", id)

    for s in data.get("shifts", []):
        cursor.execute(
            "INSERT INTO workstation_shifts (workstation_id, shift_name, start_time, end_time) VALUES (?, ?, ?, ?)",
            id,
            s["shift_name"],
            s["start_time"],
            s["end_time"]
        )

    conn.commit()
    conn.close()

    return jsonify({"message": "Updated"})

@workstations_bp.route("/workstations/<int:id>", methods=["DELETE"])
def delete_workstation(id):

    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute("DELETE FROM workstation_shifts WHERE workstation_id=?", id)
    cursor.execute("DELETE FROM workstations WHERE id=?", id)

    conn.commit()
    conn.close()

    return jsonify({"message": "Deleted"})