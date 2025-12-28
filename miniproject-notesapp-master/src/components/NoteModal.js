import React from "react";

export default function NoteModal({ note, onClose }) {
  if (!note) return null;

  return (
    <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl p-6 shadow-2xl w-11/12 md:w-1/2 relative">
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-600 hover:text-gray-900"
        >
          ✖
        </button>
        <h2 className="text-2xl font-bold">{note.title}</h2>
        <p className="mt-4">{note.description}</p>
        <div className="flex flex-wrap mt-3 gap-2">
          {note.tags.map((tag, idx) => (
            <span key={idx} className="bg-blue-200 text-blue-800 text-xs px-3 py-1 rounded-full">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
