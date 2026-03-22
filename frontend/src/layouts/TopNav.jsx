import { Calendar, Box, Settings } from "lucide-react";

export default function TopNav() {
  return (
    <div className="bg-gray-100 py-4">
      
      <div className="mx-8 bg-gray-200 rounded-full px-8 py-3 flex items-center justify-evenly w-full">

        <div className="flex items-center gap-2 text-gray-700 cursor-pointer">
          <Calendar size={18} />
          Dashboard
        </div>

        <div className="flex items-center gap-2 text-gray-700 cursor-pointer">
          <Calendar size={18} />
          Schedule
        </div>

        <div className="flex items-center gap-2 text-gray-700 cursor-pointer">
          <Box size={18} />
          Orders
        </div>
        
        <div className="flex items-center gap-2 border rounded-full px-6 py-2 bg-white shadow-sm cursor-pointer">
          <Settings size={18} />
          Master Data
        </div>

      </div>

    </div>
  );
}