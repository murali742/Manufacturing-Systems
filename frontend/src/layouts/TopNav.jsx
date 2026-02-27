import { Calendar, Box, Settings } from "lucide-react";

export default function TopNav() {
  return (
    <div className="bg-gray-100 py-4">
      <div className="mx-8 bg-gray-200 rounded-full px-8 py-3 flex items-center gap-14">

        <div className="flex items-center gap-2 text-gray-700">
          <Calendar size={18} />
          Dashboard
        </div>

        <div className="flex items-center gap-2 text-gray-700">
          <Calendar size={18} />
          Schedule
        </div>

        <div className="flex items-center gap-2 text-gray-700">
          <Box size={18} />
          Orders
        </div>

        {/* Removed ml-auto */}
        <div className="flex items-center gap-2 border rounded-full px-6 py-2 bg-white shadow-sm">
          <Settings size={18} />
          Master Data
        </div>

      </div>
    </div>
  );
}