import React from "react";

export default function SearchBar({ searchText, setSearchText }) {
  return (
    <input
      type="text"
      value={searchText}
      onChange={(e) => setSearchText(e.target.value)}
      placeholder="Search notes..."
      className="border border-gray-300 rounded-md p-2 w-full mb-4"
    />
  );
}
