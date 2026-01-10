import { useState } from "react"
import { ChevronDown, ChevronUp } from "lucide-react"

export default function AssetCard({ title, description, children }) {
  const [open, setOpen] = useState(true)

  return (
    <div className="bg-white border rounded-xl shadow-sm flex flex-col w-full h-full">

      {/* Header */}
      <div className="px-4 py-3 bg-black text-white rounded-t-xl">
        <h3 className="text-sm font-semibold">{title}</h3>
      </div>

      {/* Body */}
      <div className="p-4 flex flex-col grow">

        {/* Description */}
        <div
          onClick={() => setOpen(!open)}
          className="flex justify-between items-center cursor-pointer"
        >
          <p className="text-lg text-gray-500">
            <b>Description:</b> {description}
          </p>
          {open ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
        </div>

        {/* Collapsible content */}
        <div className={`mt-4 ${open ? "block" : "hidden"} grow text-lg`}>
          {children}
        </div>
      </div>
    </div>
  )
}
