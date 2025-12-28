import React from "react";

export default function NoteCard({ note, onPin, onArchive, onDelete, onView }) {
  return (
    <div className="bg-white rounded-lg shadow-md p-4 border border-gray-200 hover:shadow-xl transition cursor-pointer relative">
      {note.pinned && <span className="absolute top-2 right-2 text-yellow-500">📌</span>}
      <h2 className="font-semibold text-lg">{note.title}</h2>
      <p className="text-gray-700 mt-2 line-clamp-3">{note.description}</p>
      <div className="flex flex-wrap mt-2 gap-2">
        {note.tags.map((tag, idx) => (
          <span key={idx} className="bg-blue-200 text-blue-800 text-xs px-2 py-1 rounded-full">
            {tag}
          </span>
        ))}
      </div>
      <div className="flex justify-end mt-3 space-x-2 text-sm text-gray-600">
        <button onClick={onPin}>Pin</button>
        <button onClick={onArchive}>Archive</button>
        <button onClick={onDelete}>Trash</button>
        <button onClick={onView}>View</button>
      </div>
    </div>
  );
}
