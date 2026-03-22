import { useState, useEffect } from "react";
import { Clock, Search, Plus, Pencil, Trash2, X, Palette } from "lucide-react";

export default function Shifts() {

  const [shifts, setShifts] = useState([
    {
      name: "Morning Shift",
      start: "08:00",
      end: "16:00",
      color: "#3b82f6"
    },
    {
      name: "Evening Shift",
      start: "16:00",
      end: "00:00",
      color: "#8b5cf6"
    },
    {
      name: "Night Shift",
      start: "00:00",
      end: "08:00",
      color: "#111827"
    }
  ]);

  const [showModal, setShowModal] = useState(false);
  const [editingIndex, setEditingIndex] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    start: "",
    end: "",
    color: "#3b82f6"
  });

useEffect(() => {
  fetchShifts();
}, []);

const fetchShifts = async () => {
  try {
    const res = await fetch("http://localhost:5000/shifts");
    const data = await res.json();

    const backendShifts = data.map((s) => ({
      id: s.id,
      name: s.name,
      start: s.start_time?.slice(0,5),
      end: s.end_time?.slice(0,5),
      color: "#3b82f6"
    }));

    setShifts((prev) => [...prev, ...backendShifts]);

  } catch (err) {
    console.log("Backend not running");
  }
};

  const colors = [
    "#3b82f6",
    "#8b5cf6",
    "#ec4899",
    "#f97316",
    "#10b981",
    "#06b6d4",
    "#64748b",
    "#ef4444"
  ];

  const openAddModal = () => {
    setEditingIndex(null);
    setFormData({
      name: "",
      start: "",
      end: "",
      color: "#3b82f6"
    });
    setShowModal(true);
  };

  const openEditModal = (index) => {
    setEditingIndex(index);
    setFormData(shifts[index]);
    setShowModal(true);
  };

  const handleDelete = async (index) => {

  const item = shifts[index];

  const updated = shifts.filter((_, i) => i !== index);
  setShifts(updated);


  if (item.id) {
    await fetch(`http://localhost:5000/shifts/${item.id}`, {
      method: "DELETE",
    });
  }
};

  const calculateDuration = (start, end) => {
    const [sh, sm] = start.split(":").map(Number);
    const [eh, em] = end.split(":").map(Number);

    let startMin = sh * 60 + sm;
    let endMin = eh * 60 + em;

    if (endMin < startMin) endMin += 24 * 60;

    const duration = endMin - startMin;

    const h = Math.floor(duration / 60);
    const m = duration % 60;

    return `${h}h ${m}m`;
  };

 const handleSubmit = async () => {

  if (!formData.name || !formData.start || !formData.end) return;

  if (editingIndex !== null) {

    const item = shifts[editingIndex];

    const updated = [...shifts];
    updated[editingIndex] = formData;
    setShifts(updated);


    if (item.id) {
      await fetch(`http://localhost:5000/shifts/${item.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          start_time: formData.start,
          end_time: formData.end
        }),
      });
    }

  } else {

 
    setShifts([...shifts, formData]);


    await fetch("http://localhost:5000/shifts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: formData.name,
        start_time: formData.start,
        end_time: formData.end
      }),
    });

  }

  setShowModal(false);
};

  return (
    <div className="bg-white min-h-screen py-8">

      <div className="max-w-6xl mx-auto bg-white border rounded-2xl shadow-md p-6 relative">

        <div className="absolute left-0 top-0 h-full w-1 bg-gradient-to-b from-blue-600 to-purple-600 rounded-l-2xl"></div>

        <div className="flex justify-between items-start">

          <div className="flex gap-3">
            <Clock className="text-blue-600 mt-1" size={20} />
            <div>
              <h2 className="text-xl font-semibold">Shift Master</h2>
              <p className="text-gray-500 text-sm">
                Define shift timings and working hours
              </p>
            </div>
          </div>

          <button
            onClick={openAddModal}
            className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-5 py-2 rounded-xl shadow"
          >
            <Plus size={16} />
            Add Shift
          </button>

        </div>

        <div className="mt-6 relative">

          <Search
            size={16}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
          />

          <input
            placeholder="Search shifts by name or time..."
            className="w-full pl-9 bg-gray-100 rounded-xl py-2 px-3 border"
          />

        </div>

        <p className="text-gray-500 text-sm mt-4">
          Showing {shifts.length} of {shifts.length} shifts
        </p>

        <div className="grid grid-cols-3 gap-6 mt-6">

          {shifts.map((shift, index) => (

            <div
              key={index}
              className="border rounded-2xl p-5 bg-white shadow-sm"
              style={{ borderLeft: `4px solid ${shift.color}` }}
            >

              <div className="flex justify-between items-center mb-4">

                <h3 className="font-semibold text-lg">
                  {shift.name}
                </h3>

                <div
                  className="w-8 h-8 rounded-lg shadow"
                  style={{ backgroundColor: shift.color }}
                ></div>

              </div>

              <div className="space-y-3 text-sm">

                <div className="flex justify-between">
                  <span className="text-gray-500">Start:</span>
                  <span className="bg-gray-100 px-3 py-1 rounded-lg">
                    {shift.start}
                  </span>
                </div>

                <div className="flex justify-between">
                  <span className="text-gray-500">End:</span>
                  <span className="bg-gray-100 px-3 py-1 rounded-lg">
                    {shift.end}
                  </span>
                </div>

                <div className="flex justify-between">
                  <span className="text-gray-500">Duration:</span>
                  <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-lg">
                    {calculateDuration(shift.start, shift.end)}
                  </span>
                </div>

              </div>

              <div className="flex gap-3 mt-5">

                <button
                  onClick={() => openEditModal(index)}
                  className="flex-1 border rounded-lg py-2 flex items-center justify-center gap-2"
                >
                  <Pencil size={14} />
                  Edit
                </button>

                <button
                  onClick={() => handleDelete(index)}
                  className="border rounded-lg px-3 text-red-500"
                >
                  <Trash2 size={16} />
                </button>

              </div>

            </div>

          ))}

        </div>

      </div>

      {showModal && (

        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">

          <div className="bg-white w-[520px] rounded-2xl shadow-xl p-6 relative">

            <button
              onClick={() => setShowModal(false)}
              className="absolute right-4 top-4"
            >
              <X size={20} />
            </button>

            <h3 className="text-xl font-semibold mb-1">
              {editingIndex !== null ? "Update Shift" : "Add New Shift"}
            </h3>

            <p className="text-gray-500 text-sm mb-5">
              Create a new work shift with timing and color.
            </p>

            <div className="mb-4">

              <label className="text-sm font-medium">
                Shift Name
              </label>

              <input
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                className="w-full mt-2 bg-gray-100 rounded-lg px-3 py-2 border"
              />

            </div>

            <div className="grid grid-cols-2 gap-4 mb-4">

              <div>

                <label className="text-sm font-medium">
                  Begin Time
                </label>

                <input
                  type="time"
                  value={formData.start}
                  onChange={(e) =>
                    setFormData({ ...formData, start: e.target.value })
                  }
                  className="w-full mt-2 bg-gray-100 rounded-lg px-3 py-2 border"
                />

              </div>

              <div>

                <label className="text-sm font-medium">
                  End Time
                </label>

                <input
                  type="time"
                  value={formData.end}
                  onChange={(e) =>
                    setFormData({ ...formData, end: e.target.value })
                  }
                  className="w-full mt-2 bg-gray-100 rounded-lg px-3 py-2 border"
                />

              </div>

            </div>

            <div>

              <div className="flex items-center gap-2 mb-3">
                <Palette size={16} />
                <span className="font-medium">Color Code</span>
              </div>

              <div className="grid grid-cols-4 gap-3">

                {colors.map((color) => (

                  <div
                    key={color}
                    onClick={() =>
                      setFormData({ ...formData, color })
                    }
                    className={`h-12 rounded-xl cursor-pointer border-2 ${
                      formData.color === color
                        ? "border-black"
                        : "border-transparent"
                    }`}
                    style={{ backgroundColor: color }}
                  ></div>

                ))}

              </div>

              <div className="flex items-center gap-3 mt-4">

                <span className="text-gray-500 text-sm">
                  Or pick custom:
                </span>

                <input
                  type="color"
                  value={formData.color}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      color: e.target.value
                    })
                  }
                />

              </div>

            </div>

            <div className="flex justify-end gap-3 mt-6">

              <button
                onClick={() => setShowModal(false)}
                className="px-5 py-2 border rounded-lg"
              >
                Cancel
              </button>

              <button
                onClick={handleSubmit}
                className="px-5 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg"
              >
                {editingIndex !== null ? "Update Shift" : "Add Shift"}
              </button>

            </div>

          </div>

        </div>

      )}

    </div>
  );
}