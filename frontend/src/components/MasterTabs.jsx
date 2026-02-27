import { useState } from "react";

export default function MasterTabs() {
  const [activeTab, setActiveTab] = useState("Units");

  const tabs = [
    "Units",
    "Shifts",
    "Workstations",
    "Processes",
    "Routes",
    "Products",
  ];

  return (
    <div className="px-8 py-4">
      <div className="bg-gray-100 rounded-full p-2 inline-flex gap-4 shadow-sm">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-5 py-2 rounded-full text-sm font-medium transition ${
              activeTab === tab
                ? "bg-white shadow text-black"
                : "text-gray-600 hover:bg-white"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>
    </div>
  );
}