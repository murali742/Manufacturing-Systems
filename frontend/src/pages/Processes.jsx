import { useState, useEffect } from "react";
import {
  Settings,
  Search,
  Plus,
  Pencil,
  Trash2,
  X,
  Clock,
  SlidersHorizontal
} from "lucide-react";

export default function Processes() {

  const [processes, setProcesses] = useState([
    {
      name: "AOI-CAPTURE LAND VERIFICATION- FINAL PRESS",
      workstation: "AOI",
      processTime: 21,
      setupTime: 50
    },
    {
      name: "AOI-CAPTURE LAND VERIFICATION- FIRST PRESS",
      workstation: "AOI",
      processTime: 24,
      setupTime: 35
    },
    {
      name: "AOI-CAPTURE LAND VERIFICATION- FOURTH PRESS",
      workstation: "AOI",
      processTime: 19,
      setupTime: 32
    },
    {
      name: "AOI-CAPTURE LAND VERIFICATION- SECOND PRESS",
      workstation: "AOI",
      processTime: 16,
      setupTime: 57
    },
    {
      name: "AOI-CAPTURE LAND VERIFICATION- THIRD PRESS",
      workstation: "AOI",
      processTime: 33,
      setupTime: 49
    },
    {
      name: "BACK DRILLING",
      workstation: "DRILLING",
      processTime: 23,
      setupTime: 31
    }
  ]);

  useEffect(() => {
  fetchProcesses();
}, []);

const fetchProcesses = async () => {
  try {
    const res = await fetch("http://localhost:5000/processes");
    const data = await res.json();

    const backend = data.map((p) => ({
      id: p.id,
      name: p.name,
      description: p.description || "",
      category: p.category || "",
    }));

    setProcesses((prev) => [...prev, ...backend]);

  } catch {
    console.log("Backend not running");
  }
};

  const [showModal, setShowModal] = useState(false);
  const [editingIndex, setEditingIndex] = useState(null);

  const [technicalValues, setTechnicalValues] = useState([]);

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    workstation: "",
    processTime: 0,
    setupTime: 0
  });

  const workstations = ["AOI", "DRILLING", "BBT"];
  const units = ["mm", "rpm", "°C"];

  const openAddModal = () => {
    setEditingIndex(null);
    setFormData({
      name: "",
      description: "",
      workstation: "",
      processTime: 0,
      setupTime: 0
    });
    setTechnicalValues([]);
    setShowModal(true);
  };

  const openEditModal = (index) => {
    setEditingIndex(index);
    setFormData(processes[index]);
    setShowModal(true);
  };

  const handleDelete = async (index) => {

  const item = processes[index];

  setProcesses(processes.filter((_, i) => i !== index));

  if (item.id) {
    await fetch(`http://localhost:5000/processes/${item.id}`, {
      method: "DELETE",
    });
  }
};

  const addTechnicalRow = () => {
    setTechnicalValues([
      ...technicalValues,
      { name: "", value: "", unit: "" }
    ]);
  };

  const updateTechnical = (index, field, value) => {
    const updated = [...technicalValues];
    updated[index][field] = value;
    setTechnicalValues(updated);
  };

  const handleSubmit = async () => {

  if (!formData.name) return;

  if (editingIndex !== null) {

    const item = processes[editingIndex];

    const updated = [...processes];
    updated[editingIndex] = formData;
    setProcesses(updated);

    if (item.id) {
      await fetch(`http://localhost:5000/processes/${item.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
    }

  } else {

    setProcesses([...processes, formData]);

    await fetch("http://localhost:5000/processes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    });

  }

  setShowModal(false);
};

  return (
    <div className="bg-white min-h-screen py-8">

      <div className="max-w-6xl mx-auto bg-white border rounded-2xl shadow-md p-6 relative">

        <div className="absolute left-0 top-0 h-full w-1 bg-orange-500 rounded-l-2xl"></div>

        <div className="flex justify-between items-start">

          <div className="flex gap-3">

            <Settings className="text-orange-500 mt-1" size={20} />

            <div>
              <h2 className="text-xl font-semibold">Process Master</h2>

              <p className="text-gray-500 text-sm">
                Define individual manufacturing operations and their timings
              </p>
            </div>

          </div>

          <button
            onClick={openAddModal}
            className="flex items-center gap-2 bg-orange-500 text-white px-5 py-2 rounded-xl shadow"
          >
            <Plus size={16} />
            Add Process
          </button>

        </div>

        <div className="mt-6 flex justify-between">

          <div className="relative w-[400px]">

            <Search
              size={16}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <input
              placeholder="Search processes by name or workstation..."
              className="w-full pl-9 bg-gray-100 rounded-xl py-2 px-3 border"
            />

          </div>

          <div className="text-sm text-gray-500">
            Page size: <span className="bg-gray-100 px-3 py-1 rounded-lg">6</span>
          </div>

        </div>

        <p className="text-gray-500 text-sm mt-4">
          Showing {processes.length} of {processes.length} processes
        </p>

        <div className="grid grid-cols-3 gap-6 mt-6">

          {processes.map((p, index) => (

            <div
              key={index}
              className="border rounded-2xl p-5 bg-white shadow-sm"
              style={{ borderLeft: "4px solid #f97316" }}
            >

              <div className="flex justify-between items-start mb-3">

                <h3 className="font-semibold text-sm leading-snug">
                  {p.name}
                </h3>

                <Settings className="text-orange-500" size={20} />

              </div>

              <p className="text-gray-500 text-sm mb-4">
                {p.workstation}
              </p>

              <div className="flex justify-between items-center mb-2">

                <div className="flex items-center gap-2 text-gray-500 text-sm">
                  <Clock size={14} />
                  Process Time
                </div>

                <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs">
                  {p.processTime} min/pc
                </span>

              </div>

              <div className="flex justify-between items-center mb-4">

                <div className="flex items-center gap-2 text-gray-500 text-sm">
                  <SlidersHorizontal size={14} />
                  Setup Time
                </div>

                <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-xs">
                  {p.setupTime} min
                </span>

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
              {editingIndex !== null ? "Edit Process" : "Add New Process"}
            </h3>

            <p className="text-gray-500 text-sm mb-4">
              Create a new manufacturing operation with technical parameters.
            </p>

            <label className="text-sm font-medium">Process Name</label>

            <input
              placeholder="e.g., CNC Machining"
              value={formData.name}
              onChange={(e)=>setFormData({...formData,name:e.target.value})}
              className="w-full border rounded-lg px-3 py-2 mt-1 mb-4"
            />

            <label className="text-sm font-medium">Description</label>

            <input
              placeholder="e.g., Detailed description of the process"
              value={formData.description}
              onChange={(e)=>setFormData({...formData,description:e.target.value})}
              className="w-full border rounded-lg px-3 py-2 mt-1 mb-4"
            />

            <label className="text-sm font-medium">Workstation</label>

            <select
              value={formData.workstation}
              onChange={(e)=>setFormData({...formData,workstation:e.target.value})}
              className="w-full border rounded-lg px-3 py-2 mt-1 mb-4"
            >
              <option>Select workstation</option>

              {workstations.map((w)=>(
                <option key={w}>{w}</option>
              ))}
            </select>

            <div className="grid grid-cols-2 gap-4 mb-4">

              <div>

                <label className="text-sm font-medium">
                  Process Time (min/piece)
                </label>

                <input
                  type="number"
                  value={formData.processTime}
                  onChange={(e)=>setFormData({...formData,processTime:e.target.value})}
                  className="w-full border rounded-lg px-3 py-2 mt-1"
                />

              </div>

              <div>

                <label className="text-sm font-medium">
                  Setup Time (min)
                </label>

                <input
                  type="number"
                  value={formData.setupTime}
                  onChange={(e)=>setFormData({...formData,setupTime:e.target.value})}
                  className="w-full border rounded-lg px-3 py-2 mt-1"
                />

              </div>

            </div>

            <h4 className="font-medium mb-2">
              Technical Values (Optional)
            </h4>

            {technicalValues.map((t,i)=>(
              <div key={i} className="grid grid-cols-3 gap-3 mb-2">

                <input
                  placeholder="Name"
                  value={t.name}
                  onChange={(e)=>updateTechnical(i,"name",e.target.value)}
                  className="border rounded-lg px-3 py-2"
                />

                <input
                  placeholder="Value"
                  value={t.value}
                  onChange={(e)=>updateTechnical(i,"value",e.target.value)}
                  className="border rounded-lg px-3 py-2"
                />

                <select
                  value={t.unit}
                  onChange={(e)=>updateTechnical(i,"unit",e.target.value)}
                  className="border rounded-lg px-3 py-2"
                >

                  <option>Select unit</option>

                  {units.map((u)=>(
                    <option key={u}>{u}</option>
                  ))}

                </select>

              </div>
            ))}

            <button
              onClick={addTechnicalRow}
              className="flex items-center gap-2 bg-black text-white px-3 py-2 rounded-lg mt-2"
            >
              <Plus size={14} />
            </button>

            <div className="flex justify-end gap-3 mt-6">

              <button
                onClick={()=>setShowModal(false)}
                className="px-5 py-2 border rounded-lg"
              >
                Cancel
              </button>

              <button
                onClick={handleSubmit}
                className="px-5 py-2 bg-orange-500 text-white rounded-lg"
              >
                {editingIndex !== null ? "Update Process" : "Add Process"}
              </button>

            </div>

          </div>

        </div>

      )}

    </div>
  );
}