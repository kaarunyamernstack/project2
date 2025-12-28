import React from "react";

export default function TagFilter({ allTags, selectedTag, setSelectedTag }) {
  return (
    <div className="flex flex-wrap gap-2 mb-4">
      <button
        onClick={() => setSelectedTag("")}
        className={`px-3 py-1 rounded-full ${!selectedTag ? "bg-blue-500 text-white" : "bg-gray-200 text-gray-700"}`}
      >
        All
      </button>
      {allTags.map((tag, idx) => (
        <button
          key={idx}
          onClick={() => setSelectedTag(tag)}
          className={`px-3 py-1 rounded-full ${selectedTag === tag ? "bg-blue-500 text-white" : "bg-gray-200 text-gray-700"}`}
        >
          {tag}
        </button>
      ))}
    </div>
  );
}
