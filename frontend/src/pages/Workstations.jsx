import { useState, useEffect } from "react";
import {
  Settings,
  Search,
  Plus,
  Pencil,
  Trash2,
  X,
  Calendar,
  Clock,
} from "lucide-react";

export default function Workstations() {
  const [workstations, setWorkstations] = useState([
    {
      name: "AOI",
      description: "",
      assignments: [],
      shifts: ["Morning Shift", "Evening Shift"],
    },
    {
      name: "DRILLING",
      description: "",
      assignments: [],
      shifts: ["Morning Shift", "Evening Shift", "Night Shift"],
    },
    {
      name: "BBT",
      description: "",
      assignments: [],
      shifts: ["Morning Shift", "Evening Shift"],
    },
    {
      name: "CNC ROUTING",
      description: "",
      assignments: [],
      shifts: ["Morning Shift", "Evening Shift"],
    },
    {
      name: "MASK-SCREEN PRINTING",
      description: "",
      assignments: [],
      shifts: ["Morning Shift", "Evening Shift"],
    },
    {
      name: "MASK-SPRAY COATING",
      description: "",
      assignments: [],
      shifts: ["Morning Shift", "Evening Shift"],
    },
  ]);

  const [showModal, setShowModal] = useState(false);
  const [editingIndex, setEditingIndex] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    assignments: [],
  });

  useEffect(() => {
  fetchWorkstations();
}, []);

const fetchWorkstations = async () => {
  try {
    const res = await fetch("http://localhost:5000/workstations");
    const data = await res.json();

    const backend = data.map((w) => ({
      id: w.id,
      name: w.name,
      description: w.description || "",
      assignments: [],
      shifts: w.shifts ? w.shifts.split(",") : []
    }));

    setWorkstations((prev) => [...prev, ...backend]);

  } catch {
    console.log("Backend not running");
  }
};

  const shiftOptions = ["Morning Shift", "Evening Shift", "Night Shift"];

  const openAddModal = () => {
    setEditingIndex(null);
    setFormData({
      name: "",
      description: "",
      assignments: [],
    });
    setShowModal(true);
  };

  const openEditModal = (index) => {
    setEditingIndex(index);
    setFormData(workstations[index]);
    setShowModal(true);
  };

  const handleDelete = async (index) => {

  const item = workstations[index];

  setWorkstations(workstations.filter((_, i) => i !== index));

  if (item.id) {
    await fetch(`http://localhost:5000/workstations/${item.id}`, {
      method: "DELETE",
    });
  }
};

  const addAssignment = () => {
    setFormData({
      ...formData,
      assignments: [
        ...formData.assignments,
        { shift: "", start: "", end: "" },
      ],
    });
  };

  const updateAssignment = (index, field, value) => {
    const updated = [...formData.assignments];
    updated[index][field] = value;

    setFormData({
      ...formData,
      assignments: updated,
    });
  };

  const handleSubmit = async () => {

  if (!formData.name) return;

  const shifts = formData.assignments.map((a) => a.shift);

  const newWorkstation = {
    ...formData,
    shifts,
  };

  if (editingIndex !== null) {

    const item = workstations[editingIndex];

    const updated = [...workstations];
    updated[editingIndex] = newWorkstation;
    setWorkstations(updated);

    if (item.id) {
      await fetch(`http://localhost:5000/workstations/${item.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: newWorkstation.name,
          description: newWorkstation.description,
          shifts: shifts.join(",")
        }),
      });
    }

  } else {

    setWorkstations([...workstations, newWorkstation]);

    await fetch("http://localhost:5000/workstations", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: newWorkstation.name,
        description: newWorkstation.description,
        shifts: shifts.join(",")
      }),
    });

  }

  setShowModal(false);
};

  return (
    <div className="bg-white min-h-screen py-8">
      <div className="max-w-6xl mx-auto bg-white border rounded-2xl shadow-md p-6 relative">
        <div className="absolute left-0 top-0 h-full w-1 bg-gradient-to-b from-purple-600 to-pink-500 rounded-l-2xl"></div>

        <div className="flex justify-between items-start">
          <div className="flex gap-3">
            <Settings className="text-purple-600 mt-1" size={20} />

            <div>
              <h2 className="text-xl font-semibold">
                Workstation Master
              </h2>

              <p className="text-gray-500 text-sm">
                Manage machines and work centers with shift schedules
              </p>
            </div>
          </div>

          <button
            onClick={openAddModal}
            className="flex items-center gap-2 bg-gradient-to-r from-purple-600 to-pink-500 text-white px-5 py-2 rounded-xl shadow"
          >
            <Plus size={16} />
            Add Workstation
          </button>
        </div>

        <div className="mt-6 relative">
          <Search
            size={16}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
          />

          <input
            placeholder="Search workstations..."
            className="w-full pl-9 bg-gray-100 rounded-xl py-2 px-3 border"
          />
        </div>

        <p className="text-gray-500 text-sm mt-4">
          Showing {workstations.length} of {workstations.length} workstations
        </p>

        <div className="grid grid-cols-3 gap-6 mt-6">
          {workstations.map((ws, index) => (
            <div
              key={index}
              className="border rounded-2xl p-5 bg-white shadow-sm"
              style={{ borderLeft: "4px solid #a855f7" }}
            >
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-semibold text-lg">
                  {ws.name}
                </h3>

                <Settings
                  className="text-purple-500"
                  size={20}
                />
              </div>

              <div className="flex items-center gap-2 text-gray-500 text-sm mb-4">
                <Calendar size={14} />
                {ws.assignments?.length || 0} shift assignments
              </div>

              <div className="text-sm text-gray-600 mb-2">
                Active Shifts Today
              </div>

              <div className="flex flex-wrap gap-2 mb-4">
                {ws.shifts?.map((shift) => (
                  <span
                    key={shift}
                    className="flex items-center gap-1 bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs"
                  >
                    <Clock size={12} />
                    {shift}
                  </span>
                ))}
              </div>

              <div className="flex gap-3">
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
          <div className="bg-white w-[620px] rounded-2xl shadow-xl p-6 relative">
            <button
              onClick={() => setShowModal(false)}
              className="absolute right-4 top-4"
            >
              <X size={20} />
            </button>

            <h3 className="text-xl font-semibold">
              {editingIndex !== null
                ? "Edit Workstation"
                : "Add New Workstation"}
            </h3>

            <p className="text-gray-500 text-sm mb-4">
              Create a new workstation and assign shifts with date ranges.
            </p>

            <div className="mb-4">
              <label className="text-sm font-medium">
                Workstation Name
              </label>

              <input
                placeholder="e.g., CNC Machine 1"
                value={formData.name}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    name: e.target.value,
                  })
                }
                className="w-full border rounded-lg px-3 py-2 mt-1"
              />
            </div>

            <div className="mb-6">
              <label className="text-sm font-medium">
                Description
              </label>

              <input
                placeholder="e.g., High precision CNC machine for metal parts"
                value={formData.description}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    description: e.target.value,
                  })
                }
                className="w-full border rounded-lg px-3 py-2 mt-1"
              />
            </div>

            <div className="border-2 border-dashed rounded-xl p-5 mb-6">
              <h4 className="font-medium mb-4">
                Shift Assignments
              </h4>

              <div className="grid grid-cols-3 gap-4 text-sm font-medium text-gray-600 mb-2">
                <div>Shift</div>
                <div>Start Date</div>
                <div>End Date</div>
              </div>

              {formData.assignments.map((a, i) => (
                <div key={i} className="grid grid-cols-3 gap-4 mb-3">
                  <select
                    value={a.shift}
                    onChange={(e) =>
                      updateAssignment(i, "shift", e.target.value)
                    }
                    className="border rounded-lg px-3 py-2 bg-gray-100"
                  >
                    <option value="">Select shift</option>

                    {shiftOptions.map((s) => (
                      <option key={s}>{s}</option>
                    ))}
                  </select>

                  <input
                    type="date"
                    value={a.start}
                    onChange={(e) =>
                      updateAssignment(i, "start", e.target.value)
                    }
                    className="border rounded-lg px-3 py-2 bg-gray-100"
                  />

                  <input
                    type="date"
                    value={a.end}
                    onChange={(e) =>
                      updateAssignment(i, "end", e.target.value)
                    }
                    className="border rounded-lg px-3 py-2 bg-gray-100"
                  />
                </div>
              ))}

              <button
                onClick={addAssignment}
                className="w-full border rounded-lg py-2 flex items-center justify-center gap-2 hover:bg-gray-50"
              >
                <Plus size={16} />
                Add Shift Assignment
              </button>
            </div>

            <div className="flex justify-end gap-3">
              <button
                onClick={() => setShowModal(false)}
                className="px-5 py-2 border rounded-lg"
              >
                Cancel
              </button>

              <button
                onClick={handleSubmit}
                className="px-5 py-2 bg-gradient-to-r from-purple-600 to-pink-500 text-white rounded-lg"
              >
                {editingIndex !== null
                  ? "Update Workstation"
                  : "Add Workstation"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}