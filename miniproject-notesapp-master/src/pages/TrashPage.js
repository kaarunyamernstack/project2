import React, { useState, useEffect } from "react";
import NoteCard from "../components/NoteCard";

export default function TrashPage() {
  const [notes, setNotes] = useState([]);

  useEffect(() => {
    const storedNotes = JSON.parse(localStorage.getItem("notes")) || [];
    setNotes(storedNotes);
  }, []);

  const updateNote = (id, changes) => {
    const newNotes = notes.map(n => (n.id === id ? { ...n, ...changes } : n));
    setNotes(newNotes);
    localStorage.setItem("notes", JSON.stringify(newNotes));
  };

  const trashedNotes = notes.filter(n => n.trashed);

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h2 className="text-xl font-bold mb-4">Trash</h2>
      {trashedNotes.length === 0 ? (
        <p>No trashed notes</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {trashedNotes.map(note => (
            <NoteCard
              key={note.id}
              note={note}
              onPin={() => {}}
              onArchive={() => {}}
              onDelete={() => updateNote(note.id, { trashed: false })}
              onView={() => {}}
            />
          ))}
        </div>
      )}
    </div>
  );
}
