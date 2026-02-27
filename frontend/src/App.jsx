import Header from "./layouts/Header";
import TopNav from "./layouts/TopNav";
import MasterTabs from "./components/MasterTabs";
import Units from "./pages/Units";
import Footer from "./layouts/Footer";

function App() {
  return (
    <div className="flex flex-col h-screen bg-gray-200 overflow-hidden">

      <Header />
      <TopNav />
      <MasterTabs />

      {/* Content Area */}
      <div className="flex-1 px-8 py-4 flex items-start">
        <Units />
      </div>

      <Footer />

    </div>
  );
}

export default App;