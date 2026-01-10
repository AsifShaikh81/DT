import { HelpCircle, Users, Calendar } from "lucide-react";

export default function FloatingIcons() {
  return (
    <div className="fixed bottom-6 right-6 flex flex-col gap-4 z-50">

      {/* Help */}
      <button className="w-14 h-14 rounded-full bg-blue-600 text-white flex items-center justify-center shadow-lg hover:scale-105 transition">
        <HelpCircle size={24} />
      </button>

      {/* Group / Team */}
      <button className="w-14 h-14 rounded-full bg-blue-600 text-white flex items-center justify-center shadow-lg hover:scale-105 transition">
        <Users size={24} />
      </button>

      {/* Calendar */}
      <button className="w-14 h-14 rounded-full bg-blue-600 text-white flex items-center justify-center shadow-lg hover:scale-105 transition">
        <Calendar size={24} />
      </button>

    </div>
  );
}
