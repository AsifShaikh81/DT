import React from "react";
import Navbar from "./Navbar";
import AssetCard from "./AssetCard";
import JourneyBoard from "./JourneyBoard";


export default function MainContent() {
  return (
    <div className="min-h-screen bg-white">
         <JourneyBoard/>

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

      {/* 🔥 ASSET CARDS SECTION */}
      <div className="flex justify-center mt-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-[80%]">
          {/* CARD 1 – VIDEO */}
          <AssetCard
            title="Technical Project Management"
            description="Story of Alignment Scope of Agility Specific Accountable Staggering Approach"
          >
            <iframe
              className="w-full h-56 rounded-lg"
              src="https://www.youtube.com/embed/TiMRwri1xJ8"
              title="YouTube video"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </AssetCard>

          {/* CARD 2 – THREADBUILD */}
          <AssetCard
            title="Threadbuild"
            description="Watch the video and thread build, jot out key threads"
          >
            <h4 className="font-semibold mb-2">Thread A</h4>

            <div className="grid grid-cols-2 gap-3">
              <input
                className="border rounded p-2 text-sm"
                placeholder="Sub Thread 1"
              />
              <input
                className="border rounded p-2 text-sm"
                placeholder="Sub Interpretation 1"
              />
            </div>

            <button className="mt-3 bg-blue-600 text-white px-4 py-1 rounded text-sm">
              + Sub thread
            </button>

            <textarea
              className="w-full mt-4 border rounded p-2 text-sm"
              placeholder="Summary for Thread A"
            />
          </AssetCard>

          {/* CARD 3 – STRUCTURE YOUR POINTERS */}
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

          {/* CARD 4 – 4SA METHOD */}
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
                How are you going to develop your strategy?which method are you goingto use to develop a strategy?what if project is lenghty? 
              </p>
            </details>
          </AssetCard>
        </div>
      </div>
    </div>
  );
}
