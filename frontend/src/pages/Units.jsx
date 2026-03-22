import { useState, useEffect } from "react";
import { Ruler, Search, X, Pencil, Trash2 } from "lucide-react";

export default function Units() {
  const [units, setUnits] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editingIndex, setEditingIndex] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    symbol: "",
    description: "",
  });

  const fetchUnits = async () => {
    const res = await fetch("http://localhost:5000/units");
    const data = await res.json();
    setUnits(data);
  };

  useEffect(() => {
    fetchUnits();
  }, []);

  const openAddModal = () => {
    setEditingIndex(null);
    setFormData({ name: "", symbol: "", description: "" });
    setShowModal(true);
  };

  const openEditModal = (index) => {
    setEditingIndex(index);
    setFormData(units[index]);
    setShowModal(true);
  };

  const handleSubmit = async () => {
    if (!formData.name || !formData.symbol) return;

    if (editingIndex !== null) {
      await fetch(`http://localhost:5000/units/${units[editingIndex].id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });
    } else {
      await fetch("http://localhost:5000/units", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });
    }

    await fetchUnits();

    setShowModal(false);
    setFormData({ name: "", symbol: "", description: "" });
    setEditingIndex(null);
  };

  const handleDelete = async (id) => {
    await fetch(`http://localhost:5000/units/${id}`, {
      method: "DELETE",
    });

    fetchUnits();
  };

  return (
    <div className="bg-white rounded-2xl shadow-md border relative max-w-6xl mx-auto w-full p-6">
      <div className="absolute left-0 top-0 h-full w-1 bg-gradient-to-b from-blue-600 to-purple-600 rounded-l-2xl"></div>

      <div className="flex justify-between items-start">
        <div className="flex items-start gap-3">
          <Ruler className="text-purple-600 mt-1" size={20} />
          <div>
            <h2 className="text-xl font-semibold">Unit Master</h2>
            <p className="text-gray-500 text-sm mt-1">
              Define measurement units for process technical values
            </p>
          </div>
        </div>

        <button
          onClick={openAddModal}
          className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-2 rounded-xl shadow"
        >
          + Add Unit
        </button>
      </div>

      <div className="mt-5 flex items-center gap-4">
        <div className="relative flex-1">
          <Search
            size={16}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
          />
          <input
            placeholder="Search units..."
            className="w-full pl-9 bg-gray-100 rounded-xl py-2 px-3 border"
          />
        </div>

        <div className="bg-purple-100 text-purple-700 px-4 py-1 rounded-full text-sm">
          {units.length} {units.length === 1 ? "unit" : "units"}
        </div>
      </div>

      {units.length === 0 ? (
        <div className="mt-6 border-2 border-dashed border-gray-300 rounded-2xl p-8 text-center text-gray-400">
          <Ruler size={30} className="mx-auto mb-3 opacity-50" />
          <p>No units defined yet</p>
        </div>
      ) : (
        <div className="mt-6">
          <table className="w-full text-sm table-fixed">
            <thead className="border-b">
              <tr>
                <th className="py-2 text-left w-1/3">Unit Name</th>
                <th className="w-1/6 text-left">Symbol</th>
                <th className="w-1/3 text-left">Description</th>
                <th className="text-right w-1/6">Actions</th>
              </tr>
            </thead>

            <tbody>
              {units.map((unit, index) => (
                <tr key={unit.id} className="border-b">
                  <td className="py-3">{unit.name}</td>

                  <td>
                    <span className="bg-gray-200 px-3 py-1 rounded-full text-xs">
                      {unit.symbol}
                    </span>
                  </td>

                  <td className="text-gray-600">{unit.description}</td>

                  <td className="text-right">
                    <div className="flex justify-end gap-3">
                      <Pencil
                        size={16}
                        onClick={() => openEditModal(index)}
                        className="cursor-pointer"
                      />
                      <Trash2
                        size={16}
                        onClick={() => handleDelete(unit.id)}
                        className="text-red-500 cursor-pointer"
                      />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {showModal && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white w-[400px] rounded-2xl shadow-xl p-6 relative">
            <button
              onClick={() => setShowModal(false)}
              className="absolute right-4 top-4"
            >
              <X size={18} />
            </button>

            <h3 className="text-lg font-semibold">
              {editingIndex !== null ? "Edit Unit" : "Add New Unit"}
            </h3>

            <div className="space-y-3 mt-4">
              <input
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                placeholder="Unit Name"
                className="w-full border rounded-lg px-3 py-2"
              />

              <input
                value={formData.symbol}
                onChange={(e) =>
                  setFormData({ ...formData, symbol: e.target.value })
                }
                placeholder="Symbol"
                className="w-full border rounded-lg px-3 py-2"
              />

              <textarea
                value={formData.description}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    description: e.target.value,
                  })
                }
                placeholder="Description"
                className="w-full border rounded-lg px-3 py-2"
              />
            </div>

            <div className="flex justify-end gap-3 mt-6">
              <button
                onClick={() => setShowModal(false)}
                className="px-4 py-2 border rounded-lg"
              >
                Cancel
              </button>

              <button
                onClick={handleSubmit}
                className="px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg"
              >
                {editingIndex !== null ? "Update Unit" : "Add Unit"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}