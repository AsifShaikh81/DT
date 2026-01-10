import React, { useEffect, useState } from "react";
import Navbar from "./Navbar";
import AssetCard from "./AssetCard";
import JourneyBoard from "./JourneyBoard";
import FloatingIcons from "./FloatingIcons";
import NotesBoard from "./NotesBoard";
import axios from "axios";

export default function MainContent() {
  const [ytTask, setYtTask] = useState(null);
  const [loading, setLoading] = useState(true);

// here rendering yt task from Dt.json
useEffect(() => {
  const fetchYtTask = async () => {
    try {
      const response = await axios.get("/DT.json");
      const data = response.data;

      const firstTask = data.tasks[0];
      const videoAsset = firstTask.assets.find(
        (asset) => asset.asset_content_type === "video"
      );

      setYtTask(videoAsset);
    } catch (error) {
      console.error("Error loading local JSON:", error);
    } finally {
      setLoading(false);
    }
  };

  fetchYtTask();
}, []);

  return (
    <div className="min-h-screen bg-white">
      <JourneyBoard />
      <Navbar />

      {/* Header */}
      <div className="flex justify-between items-center px-24 mt-6">
        <h1 className="text-blue-700 text-2xl font-bold">
          Technical Project Management
        </h1>
        <button className="bg-blue-700 text-white px-6 h-12 rounded-full">
          Submit task
        </button>
      </div>

      {/* Explore Box */}
      <div className="flex justify-center mt-6">
        <div className="bg-gray-100 rounded-lg p-6 w-[80%]">
          <h2 className="text-lg font-semibold text-black mb-1">
            Explore the world of management
          </h2>
          <p className="text-sm text-gray-600 leading-relaxed">
            As a project manager, you play an important role in leading a
            project through initiation, planning, execution, monitoring,
            controlling and completion. How? Do you want to manage each and
            every step of your life?
          </p>
        </div>
      </div>

      {/* ASSET CARDS */}
      <div className="flex justify-center mt-10">
        <div className="flex flex-wrap gap-8 w-[80%] items-stretch">

          {/* CARD 1 - Dynamic YouTube Task */}
          <div className="w-full md:w-[48%] flex">
            {loading ? (
              <p className="text-gray-500">Loading video...</p>
            ) : ytTask ? (
              <AssetCard
                title={ytTask.asset_title}
                description={ytTask.asset_description}
              >
                <iframe
                  className="w-full h-56 rounded-lg"
                  src={ytTask.asset_content.trim()}
                  title={ytTask.asset_title}
                  frameBorder="0"
                  allowFullScreen
                />
              </AssetCard>
            ) : (
              <p className="text-gray-500">No video asset available</p>
            )}
          </div>

          {/* CARD 2 */}
          <div className="w-full md:w-[48%] flex">
            <AssetCard
              title="Threadbuild"
              description="Watch the video and thread build, jot out key threads"
            >
              <h4 className="font-semibold mb-2">Thread A</h4>

              <div className="grid grid-cols-2 gap-3">
                <input className="border rounded p-2 text-sm" placeholder="Sub Thread 1" />
                <input className="border rounded p-2 text-sm" placeholder="Sub Interpretation 1" />
              </div>

              <button className="mt-3 bg-blue-600 text-white px-4 py-1 rounded text-sm">
                + Sub thread
              </button>

              <textarea
                className="w-full mt-4 border rounded p-2 text-sm"
                placeholder="Summary for Thread A"
              />
            </AssetCard>
          </div>

          {/* CARD 3 */}
          <div className="w-full md:w-[48%] flex">
            <AssetCard
              title="Structure Your Pointers"
              description="Write a 400-500 word article from your thread"
            >
              <input
                className="w-full border rounded p-2 mb-3 text-sm"
                placeholder="Title"
              />
              <textarea
                className="w-full h-32 border rounded p-2 text-sm"
                placeholder="Content"
              />
            </AssetCard>
          </div>

          {/* CARD 4 */}
          <div className="w-full md:w-[48%] flex">
            <AssetCard title="4SA Method" description="To explore more read more">
              <details className="mb-2">
                <summary className="cursor-pointer font-medium">
                  Introduction
                </summary>
                <p className="text-sm mt-2 text-gray-600">
                  The 4SA Method helps bring ideas into a structured process.
                </p>
              </details>

              <details>
                <summary className="cursor-pointer font-medium">Thread A</summary>
                <p className="text-sm mt-2 text-gray-600">
                  How are you going to develop your strategy? Which method will you use if the project is lengthy?
                </p>
              </details>
            </AssetCard>
          </div>

        </div>
      </div>

      {/* Floating icons and Notes Board */}
      <FloatingIcons />
      <NotesBoard />

    </div>
  );
}
