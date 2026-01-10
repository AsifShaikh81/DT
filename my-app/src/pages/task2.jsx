import { useEffect, useState } from "react"
import axios from "axios"
import AssetCard from "../components/AssetCard"

export default function Task2() {
  const [assets, setAssets] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchTaskData = async () => {
      try {
        const response = await axios.get(
          "https://dev.deepthought.education/assets/uploads/files/files/others/dddugky_project.json"
        )

        // Task-2 requirement: render assets of ONE task
        const taskAssets = response.data.tasks[0].assets
        setAssets(taskAssets)
      } catch (err) {
        setError("Failed to load task data")
        console.error(err)
      } finally {
        setLoading(false)
      }
    }

    fetchTaskData()
  }, [])

  if (loading) {
    return <div className="text-center mt-10">Loading...</div>
  }

  if (error) {
    return <div className="text-center mt-10 text-red-600">{error}</div>
  }

  return (
    <div className="max-w-6xl mx-auto px-6 py-8">
      <h1 className="text-2xl font-bold mb-6">
        Explore the world of management
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {assets.map((asset) => (
          <AssetCard
            key={asset.asset_id}
            title={asset.asset_title}
            description={asset.asset_description}
          >
            {renderAssetContent(asset)}
          </AssetCard>
        ))}
      </div>
    </div>
  )
}

/* 🔁 Asset Content Renderer */
function renderAssetContent(asset) {
  switch (asset.asset_content_type) {
    case "video":
      return (
        <iframe
          className="w-full h-56 rounded-lg"
          src={asset.asset_content}
          title="Asset Video"
          allowFullScreen
        />
      )

    case "article":
      return (
        <>
          <input
            className="w-full border rounded p-2 mb-3 text-sm"
            placeholder="Title"
          />
          <textarea
            className="w-full h-32 border rounded p-2 text-sm"
            placeholder="Write your article here..."
          />
        </>
      )

    case "thread":
      return (
        <>
          <div className="grid grid-cols-2 gap-3">
            <input
              className="border rounded p-2 text-sm"
              placeholder="Sub Thread"
            />
            <input
              className="border rounded p-2 text-sm"
              placeholder="Interpretation"
            />
          </div>

          <textarea
            className="w-full mt-4 border rounded p-2 text-sm"
            placeholder="Summary"
          />
        </>
      )

    case "description":
      return (
        <p className="text-sm text-gray-600">
          {asset.asset_content}
        </p>
      )

    default:
      return <p className="text-sm text-gray-400">Unsupported asset type</p>
  }
}
