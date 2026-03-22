import { useState, useEffect } from "react";
import { Package, Search, Pencil, Trash2, Plus, X, GitBranch } from "lucide-react";

export default function Products() {

  const routes = [
    "Standard PCB Main Route",
    "HDI PCB Main Route",
    "Quick Turn Sub-Route"
  ];

  const [products, setProducts] = useState([
    {
      name: "Standard PCB",
      description: "Standard 4-layer PCB with ENIG finish",
      route: "No route",
      processes: [
        "MULTILAYER PRESSING",
        "DRILL TOOLING HOLES",
        "ELECTROLESS COPPER"
      ]
    },
    {
      name: "HDI PCB",
      description: "High-density interconnect PCB with laser drilling",
      route: "No route",
      processes: [
        "MULTILAYER PRESSING",
        "Laser Drill",
        "ELECTROLESS COPPER"
      ]
    }
  ]);

  const [showModal, setShowModal] = useState(false);
  const [editingIndex, setEditingIndex] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    route: ""
  });

  useEffect(() => {
  fetchProducts();
}, []);

const fetchProducts = async () => {
  try {
    const res = await fetch("http://localhost:5000/products");
    const data = await res.json();

    setProducts((prev) => [...prev, ...data]);

  } catch {
    console.log("Backend not running");
  }
};

  const openAddModal = () => {
    setEditingIndex(null);
    setFormData({
      name: "",
      description: "",
      route: ""
    });
    setShowModal(true);
  };

  const openEditModal = (index) => {
    setEditingIndex(index);
    setFormData(products[index]);
    setShowModal(true);
  };

  const handleDelete = async (index) => {

  const item = products[index];

  setProducts(products.filter((_, i) => i !== index));

  if (item.id) {
    await fetch(`http://localhost:5000/products/${item.id}`, {
      method: "DELETE",
    });
  }
};

  const handleSubmit = async () => {

  if (!formData.name) return;

  if (editingIndex !== null) {

    const item = products[editingIndex];

    const updated = [...products];
    updated[editingIndex] = formData;
    setProducts(updated);

    if (item.id) {
      await fetch(`http://localhost:5000/products/${item.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
    }

  } else {

    setProducts([...products, formData]);

    await fetch("http://localhost:5000/products", {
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

        <div className="absolute left-0 top-0 h-full w-1 bg-green-600 rounded-l-2xl"></div>

        {/* HEADER */}

        <div className="flex justify-between items-start">

          <div className="flex gap-3">

            <Package className="text-green-600 mt-1" size={20} />

            <div>
              <h2 className="text-xl font-semibold">Product Master</h2>

              <p className="text-gray-500 text-sm">
                Define products with main routes and value-based routing
              </p>
            </div>

          </div>

          <button
            onClick={openAddModal}
            className="flex items-center gap-2 bg-green-600 text-white px-5 py-2 rounded-xl shadow"
          >
            <Plus size={16} />
            Add Product
          </button>

        </div>

        <div className="flex justify-between mt-6">

          <div className="relative w-[400px]">

            <Search
              size={16}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <input
              placeholder="Search products..."
              className="w-full pl-9 bg-gray-100 rounded-xl py-2 px-3 border"
            />

          </div>

          <div className="text-sm text-gray-500">
            <span className="bg-gray-100 px-3 py-1 rounded-lg">5</span>
          </div>

        </div>

        <table className="w-full mt-6 text-sm">

          <thead className="border-b">

            <tr className="text-left">

              <th className="py-3">Product Name</th>
              <th>Description</th>
              <th>Main Route</th>
              <th>Process Sequence</th>
              <th className="text-right">Actions</th>

            </tr>

          </thead>

          <tbody>

            {products.map((p, index) => (

              <tr key={index} className="border-b">

                <td className="py-4 font-medium">{p.name}</td>

                <td>{p.description}</td>

                <td className="text-gray-500">{p.route || "No route"}</td>

                <td>

                  <div className="flex flex-wrap gap-2">

                    {p.processes?.map((proc,i)=>(
                      <span
                        key={i}
                        className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs"
                      >
                        {i+1}. {proc}
                      </span>
                    ))}

                  </div>

                </td>

                <td className="text-right">

                  <div className="flex justify-end gap-4">

                    <Pencil
                      size={16}
                      className="cursor-pointer"
                      onClick={()=>openEditModal(index)}
                    />

                    <Trash2
                      size={16}
                      className="text-red-500 cursor-pointer"
                      onClick={()=>handleDelete(index)}
                    />

                  </div>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

      {showModal && (

        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">

          <div className="bg-white w-[600px] rounded-2xl shadow-xl p-6 relative">

            <button
              onClick={()=>setShowModal(false)}
              className="absolute right-4 top-4"
            >
              <X size={18}/>
            </button>

            <h2 className="text-xl font-semibold">
              {editingIndex !== null ? "Edit Product" : "Add New Product"}
            </h2>

            <p className="text-gray-500 text-sm mt-1">
              Create a new product by selecting a main route and configuring process values.
            </p>

            <div className="mt-5">

              <label className="text-sm font-medium">
                Product Name
              </label>

              <input
                placeholder="e.g., PCB 4-Layer HDI"
                value={formData.name}
                onChange={(e)=>setFormData({...formData,name:e.target.value})}
                className="w-full mt-1 border rounded-lg px-3 py-2"
              />

            </div>

            <div className="mt-4">

              <label className="text-sm font-medium">
                Description
              </label>

              <textarea
                placeholder="Product description or specifications"
                value={formData.description}
                onChange={(e)=>setFormData({...formData,description:e.target.value})}
                className="w-full mt-1 border rounded-lg px-3 py-2"
              />

            </div>

            <div className="mt-5">

              <div className="flex items-center gap-2 mb-2">

                <GitBranch size={16} className="text-blue-600"/>

                <label className="text-sm font-medium">
                  Main Route
                </label>

              </div>

              <select
                value={formData.route}
                onChange={(e)=>setFormData({...formData,route:e.target.value})}
                className="w-full border rounded-lg px-3 py-2"
              >

                <option value="">Select main route</option>

                {routes.map((r)=>(
                  <option key={r}>{r}</option>
                ))}

              </select>

            </div>

            <div className="flex justify-end gap-3 mt-6">

              <button
                onClick={()=>setShowModal(false)}
                className="px-5 py-2 border rounded-lg"
              >
                Cancel
              </button>

              <button
                onClick={handleSubmit}
                className="px-5 py-2 bg-green-600 text-white rounded-lg"
              >
                {editingIndex !== null ? "Update Product" : "Create Product"}
              </button>

            </div>

          </div>

        </div>

      )}

    </div>
  );
}