import { Factory } from "lucide-react";

export default function Header() {
  return (
    <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-10 py-10">
      <div className="max-w-7xl mx-auto flex items-center gap-4">
        <Factory size={32} />

        <div>
          <h1 className="text-2xl font-semibold">
            Manufacturing Production Scheduling
          </h1>
          <p className="text-sm opacity-90 mt-1">
            Intelligent production planning and resource optimization
          </p>
        </div>
      </div>
    </div>
  );
}