import { useState } from "react";
import { ChevronLeft } from "lucide-react";

export default function JourneyBoard() {
  const [open, setOpen] = useState(true);

  return (
    <>
      {/* SIDEBAR */}
      <div
        className={`fixed top-20 left-0 h-[80vh] w-[260px] bg-white shadow-lg rounded-r-xl
        transition-all duration-300 z-50
        ${open ? "translate-x-0" : "-translate-x-[220px]"}`}
      >
        {/* HEADER */}
        <div className="flex items-center justify-between bg-black text-white px-4 py-3 rounded-tr-xl">
          <span className="font-semibold">Journey Board</span>

          {/* TOGGLE BUTTON */}
          <button
            onClick={() => setOpen(!open)}
            className="bg-white text-black rounded-full p-1"
          >
            <ChevronLeft
              size={18}
              className={`transition-transform duration-300 ${
                open ? "rotate-180" : "rotate-0"
              }`}
            />
          </button>
        </div>

        {/* CONTENT */}
        <div className="p-4 text-sm">
          <ul className="space-y-2 list-disc pl-4">
            <li className="font-semibold">Explore the world of management</li>
            <li>Technical Project Management</li>
            <li>Threadbuild</li>
            <li>Structure your pointers</li>
            <li>4SA Method</li>
          </ul>
        </div>
      </div>
    </>
  );
}
