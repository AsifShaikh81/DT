import { useState } from "react"
import { ChevronDown, ChevronUp } from "lucide-react"

export default function AssetCard({ title, description, children }) {
  const [open, setOpen] = useState(true)

  return (
    <div className="bg-white border rounded-xl shadow-sm">
      
      {/* Header */}
      <div
        onClick={() => setOpen(!open)}
        className="flex justify-between items-center px-4 py-3 bg-black text-white rounded-t-xl cursor-pointer"
      >
        <h3 className="text-sm font-semibold">{title}</h3>
        {open ? <ChevronUp /> : <ChevronDown />}
      </div>

      {/* Body */}
      {open && (
        <div className="p-4">
          <p className="text-xs text-gray-500 mb-3">
            <b>Description:</b> {description}
          </p>
          {children}
        </div>
      )}
    </div>
  )
}
