import { useState } from "react";
import { X } from "lucide-react";

export default function NotesBoard() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* TOGGLE TAB */}
      {!open && (
        <div
          onClick={() => setOpen(true)}
          className="fixed right-0 top-1/2 -translate-y-1/2 bg-black text-white px-2 py-6 rounded-l-xl cursor-pointer z-50 shadow-lg"
        >
          <p className="writing-mode-vertical text-sm tracking-widest">
            N O T E S
          </p>
        </div>
      )}

      {/* NOTES PANEL */}
      {open && (
        <div className="fixed right-0 top-0 h-full w-80 bg-white shadow-2xl z-50 flex flex-col">

          {/* HEADER */}
          <div className="flex justify-between items-center px-4 py-3 bg-black text-white">
            <h3 className="text-sm font-semibold">Notes Board</h3>
            <X className="cursor-pointer" onClick={() => setOpen(false)} />
          </div>

          {/* CONTENT */}
          <div className="p-4 flex-1 overflow-y-auto">
            <textarea
              placeholder="Write your notes here..."
              className="w-full h-full border rounded-lg p-3 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>
      )}
    </>
  );
}
