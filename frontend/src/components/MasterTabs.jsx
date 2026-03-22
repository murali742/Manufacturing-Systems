export default function MasterTabs({ activeTab, setActiveTab }) {

  const tabs = [
    { id: "units", label: "Units" },
    { id: "shifts", label: "Shifts" },
    { id: "workstations", label: "Workstations" },
    { id: "processes", label: "Processes" },
    { id: "routes", label: "Routes" },
    { id: "products", label: "Products" }
  ];

  return (
    <div className="mx-8 mt-6">

      <div className="flex gap-3 bg-gray-200 p-2 rounded-full w-fit">

        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-5 py-2 rounded-full text-sm font-medium transition
            ${
              activeTab === tab.id
                ? "bg-white shadow text-black"
                : "text-gray-600 hover:bg-white"
            }`}
          >
            {tab.label}
          </button>
        ))}

      </div>

    </div>
  );
}