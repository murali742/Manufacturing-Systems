import { useState, useEffect } from "react";
import {
  GitBranch,
  Search,
  Layers,
  Pencil,
  Trash2,
  Plus,
  X
} from "lucide-react";

export default function Routes() {

  const processesList = [
    "MULTILAYER PRESSING",
    "DRILL TOOLING HOLES",
    "ELECTROLESS COPPER",
    "ELECTRO PLATING",
    "MICROVIA PLATING",
    "VIA FILLING",
    "FINAL INSPECTION"
  ];

  const defaultRoutes = [
    {
      name: "Standard PCB Main Route",
      description: "Main manufacturing route for standard 4-layer PCB",
      type: "main",
      processes: [
        "MULTILAYER PRESSING",
        "DRILL TOOLING HOLES",
        "ELECTROLESS COPPER",
        "ELECTRO PLATING",
        "ELECTROLESS NICKEL IMMERSION GOLD"
      ]
    },
    {
      name: "HDI PCB Main Route",
      description: "Main manufacturing route for HDI PCB with laser drilling",
      type: "main",
      processes: [
        "MULTILAYER PRESSING",
        "Laser Drill",
        "ELECTROLESS COPPER",
        "MICROVIA PLATING",
        "VIA FILLING"
      ]
    },
    {
      name: "Multilayer HDI Sub-Route",
      description: "Alternative sub-route for complex HDI boards",
      type: "sub",
      processes: [
        "MULTILAYER PRESSING",
        "Laser Drill",
        "MICROVIA PLATING",
        "GREEN PSR4000HFX",
        "FINAL INSPECTION"
      ]
    },
    {
      name: "Quick Turn Sub-Route",
      description: "Fast track sub-route for urgent orders",
      type: "sub",
      processes: [
        "MULTILAYER PRESSING",
        "DRILL TOOLING HOLES",
        "ELECTRO PLATING",
        "SOLDER MASK",
        "FINAL INSPECTION"
      ]
    }
  ];

  const [routes, setRoutes] = useState(defaultRoutes);
  const [filter, setFilter] = useState("all");

  const [showModal, setShowModal] = useState(false);
  const [editingIndex, setEditingIndex] = useState(null);

  const [selectedProcess, setSelectedProcess] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    type: "main",
    processes: []
  });

  useEffect(() => {
  fetchRoutes();
}, []);

const fetchRoutes = async () => {
  try {
    const res = await fetch("http://localhost:5000/routes");
    const data = await res.json();

    const backend = data.map((r) => ({
      id: r.id,
      name: r.name,
      description: r.description || "",
      steps: r.steps ? r.steps.split(",") : [],
    }));

    setRoutes((prev) => [...prev, ...backend]);

  } catch {
    console.log("Backend not running");
  }
};

  const openAddModal = () => {
    setEditingIndex(null);
    setFormData({
      name: "",
      description: "",
      type: "main",
      processes: []
    });
    setShowModal(true);
  };

  const openEditModal = (index) => {
    setEditingIndex(index);
    setFormData(routes[index]);
    setShowModal(true);
  };

  const handleDelete = async (index) => {
  const item = routes[index];

  setRoutes(routes.filter((_, i) => i !== index));

  if (item.id) {
    await fetch(`http://localhost:5000/routes/${item.id}`, {
      method: "DELETE",
    });
  }
};

  const addProcess = () => {

    if (!selectedProcess) return;

    setFormData({
      ...formData,
      processes: [...formData.processes, selectedProcess]
    });

    setSelectedProcess("");
  };

  const handleSubmit = async () => {

  if (!formData.name) return;

  const steps = formData.steps.join(",");

  if (editingIndex !== null) {

    const item = routes[editingIndex];

    const updated = [...routes];
    updated[editingIndex] = formData;
    setRoutes(updated);

    if (item.id) {
      await fetch(`http://localhost:5000/routes/${item.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          steps
        }),
      });
    }

  } else {

    setRoutes([...routes, formData]);

    await fetch("http://localhost:5000/routes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...formData,
        steps
      }),
    });

  }

  setShowModal(false);
};

  const filteredRoutes = routes.filter((r) => {
    if (filter === "main") return r.type === "main";
    if (filter === "sub") return r.type === "sub";
    return true;
  });

  return (
    <div className="bg-white min-h-screen py-8">

      <div className="max-w-6xl mx-auto bg-white border rounded-2xl shadow-md p-6 relative">

        <div className="absolute left-0 top-0 h-full w-1 bg-purple-600 rounded-l-2xl"></div>

        <div className="flex justify-between items-start">

          <div className="flex gap-3">

            <GitBranch className="text-purple-600 mt-1" size={20} />

            <div>
              <h2 className="text-xl font-semibold">Route Master</h2>

              <p className="text-gray-500 text-sm">
                Define main routes and sub-routes with process sequences
              </p>
            </div>

          </div>

          <button
            onClick={openAddModal}
            className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-2 rounded-xl shadow"
          >
            + Add Route
          </button>

        </div>

        <div className="flex justify-between mt-6">

          <div className="relative w-[400px]">

            <Search
              size={16}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <input
              placeholder="Search routes by name or description..."
              className="w-full pl-9 bg-gray-100 rounded-xl py-2 px-3 border"
            />

          </div>

          <div className="text-sm text-gray-500">
            Page size: <span className="bg-gray-100 px-3 py-1 rounded-lg">10</span>
          </div>

        </div>

        <p className="text-gray-500 text-sm mt-4">
          Showing {filteredRoutes.length} of {routes.length} routes
        </p>

        <div className="flex gap-3 mt-4">

          <button onClick={() => setFilter("all")} className="bg-gray-100 px-4 py-1 rounded-full text-sm">
            All Routes
          </button>

          <button onClick={() => setFilter("main")} className="bg-gray-100 px-4 py-1 rounded-full text-sm">
            Main Routes
          </button>

          <button onClick={() => setFilter("sub")} className="bg-gray-100 px-4 py-1 rounded-full text-sm">
            Sub Routes
          </button>

        </div>

        <div className="grid grid-cols-2 gap-6 mt-6">

          {filteredRoutes.map((route, index) => (

            <div
              key={index}
              className="border rounded-2xl p-5 shadow-sm bg-white"
              style={{ borderLeft: "4px solid #f97316" }}
            >

              <div className="flex justify-between">

                <div>

                  <h3 className="font-semibold">
                    {route.name}
                  </h3>

                  <p className="text-sm text-gray-500 mt-1">
                    {route.description}
                  </p>

                </div>

                <Layers className="text-orange-500" />

              </div>

              <p className="text-sm text-gray-500 mt-4 mb-2">
                Process Sequence ({route.processes.length} steps)
              </p>

              <div className="bg-gray-100 rounded-lg p-3 max-h-[150px] overflow-y-auto">

                {route.processes.map((p, i) => (

                  <div key={i} className="flex gap-3 mb-2">

                    <div className="bg-blue-100 text-blue-700 px-2 py-1 rounded text-xs">
                      {i + 1}
                    </div>

                    <p className="text-sm">{p}</p>

                  </div>

                ))}

              </div>

              <div className="flex gap-3 mt-4">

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
              {editingIndex !== null ? "Edit Route" : "Add New Route"}
            </h3>

            <p className="text-gray-500 text-sm mb-4">
              Create a new main route or sub-route with a sequence of processes.
            </p>

            <label className="text-sm font-medium">Route Name</label>

            <input
              placeholder="e.g., Standard 4-Layer PCB Route"
              value={formData.name}
              onChange={(e)=>setFormData({...formData,name:e.target.value})}
              className="w-full border rounded-lg px-3 py-2 mt-1 mb-4"
            />

            <label className="text-sm font-medium">
              Description (Optional)
            </label>

            <input
              placeholder="Brief description of this route"
              value={formData.description}
              onChange={(e)=>setFormData({...formData,description:e.target.value})}
              className="w-full border rounded-lg px-3 py-2 mt-1 mb-4"
            />

            <label className="text-sm font-medium">
              Process Sequence
            </label>

            <div className="flex gap-2 mt-2">

              <select
                value={selectedProcess}
                onChange={(e)=>setSelectedProcess(e.target.value)}
                className="flex-1 border rounded-lg px-3 py-2"
              >
                <option>Select a process to add</option>

                {processesList.map((p)=>(
                  <option key={p}>{p}</option>
                ))}

              </select>

              <button
                onClick={addProcess}
                className="bg-gray-600 text-white px-4 rounded-lg flex items-center gap-1"
              >
                <Plus size={14}/>
                Add
              </button>

            </div>

            {formData.processes.length === 0 ? (

              <div className="border-dashed border-2 border-gray-300 p-6 rounded-xl text-center text-gray-400 mt-4">
                No processes added yet. Select processes above to build the route sequence.
              </div>

            ) : (

              <div className="bg-gray-100 rounded-lg p-3 mt-4">

                {formData.processes.map((p,i)=>(
                  <div key={i} className="flex gap-2 mb-1">

                    <span className="bg-blue-100 text-blue-700 px-2 py-1 rounded text-xs">
                      {i+1}
                    </span>

                    <span className="text-sm">{p}</span>

                  </div>
                ))}

              </div>

            )}

            <div className="flex justify-end gap-3 mt-6">

              <button
                onClick={()=>setShowModal(false)}
                className="px-5 py-2 border rounded-lg"
              >
                Cancel
              </button>

              <button
                onClick={handleSubmit}
                className="px-5 py-2 bg-purple-600 text-white rounded-lg"
              >
                {editingIndex !== null ? "Update Route" : "Add Route"}
              </button>

            </div>

          </div>

        </div>

      )}

    </div>
  );
}