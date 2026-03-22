import { useState } from "react";

import Header from "./layouts/Header";
import TopNav from "./layouts/TopNav";
import Footer from "./layouts/Footer";
import MasterTabs from "./components/MasterTabs";

import Units from "./pages/Units";
import Shifts from "./pages/Shifts";
import Workstations from "./pages/Workstations";
import Processes from "./pages/Processes";
import Routes from "./pages/Routes";
import Products from "./pages/Products";

export default function App() {

  const [activeTab, setActiveTab] = useState("units");

  return (
    <div className="min-h-screen flex flex-col bg-white">

      <Header />

      <TopNav />

      <MasterTabs
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />

      <div className="flex-1 px-6 py-6">

        {activeTab === "units" && <Units />}

        {activeTab === "shifts" && <Shifts />}

        {activeTab === "workstations" && <Workstations />}

        {activeTab === "processes" && <Processes />}

        {activeTab === "routes" && <Routes />}

        {activeTab === "products" && <Products />}

      </div>

      <Footer />

    </div>
  );
}