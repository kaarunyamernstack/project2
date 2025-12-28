import React, { useState, useEffect } from "react";
import NoteCard from "../components/NoteCard";
import NoteModal from "../components/NoteModal";
import SearchBar from "../components/SearchBar";
import TagFilter from "../components/TagFilter";

export default function NotesPage() {
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [tagsInput, setTagsInput] = useState("");
  const [selectedTag, setSelectedTag] = useState("");
  const [searchText, setSearchText] = useState("");
  const [modalNote, setModalNote] = useState(null);

  useEffect(() => {
    const storedNotes = JSON.parse(localStorage.getItem("notes")) || [];
    setNotes(storedNotes);
  }, []);

  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);

  const addNote = () => {
    if (!title || !description) return;
    const newNote = {
      id: Date.now(),
      title,
      description,
      tags: tagsInput.split(",").map(tag => tag.trim()).filter(Boolean),
      pinned: false,
      archived: false,
      trashed: false
    };
    setNotes([newNote, ...notes]);
    setTitle("");
    setDescription("");
    setTagsInput("");
  };

  const updateNote = (id, changes) => {
    setNotes(notes.map(n => (n.id === id ? { ...n, ...changes } : n)));
  };

  const filteredNotes = notes
    .filter(n => !n.trashed && !n.archived)
    .filter(n => !selectedTag || n.tags.includes(selectedTag))
    .filter(n => n.title.toLowerCase().includes(searchText.toLowerCase()) || n.description.toLowerCase().includes(searchText.toLowerCase()))
    .sort((a, b) => b.pinned - a.pinned);

  const allTags = Array.from(new Set(notes.flatMap(n => n.tags)));

  return (
    <div>
      {/* Add Note */}
      <div className="bg-white p-6 rounded-xl shadow-md mb-6">
        <h2 className="font-semibold mb-3">Add a Note</h2>
        <input
          type="text"
          value={title}
          onChange={e => setTitle(e.target.value)}
          placeholder="Title"
          className="border border-gray-300 rounded-md p-2 w-full mb-2"
        />
        <textarea
          value={description}
          onChange={e => setDescription(e.target.value)}
          placeholder="Take a note..."
          className="border border-gray-300 rounded-md p-2 w-full mb-2"
        ></textarea>
        <input
          type="text"
          value={tagsInput}
          onChange={e => setTagsInput(e.target.value)}
          placeholder="Tags (comma separated)"
          className="border border-gray-300 rounded-md p-2 w-full mb-2"
        />
        <button
          onClick={addNote}
          className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600"
        >
          Add Note
        </button>
      </div>

      {/* Search & Filter */}
      <SearchBar searchText={searchText} setSearchText={setSearchText} />
      <TagFilter allTags={allTags} selectedTag={selectedTag} setSelectedTag={setSelectedTag} />

      {/* Notes */}
      <h3 className="font-semibold mb-3">My Notes</h3>
      {filteredNotes.length === 0 ? (
        <p className="text-gray-500">No notes found.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredNotes.map(note => (
            <NoteCard
              key={note.id}
              note={note}
              onPin={() => updateNote(note.id, { pinned: !note.pinned })}
              onArchive={() => updateNote(note.id, { archived: true })}
              onDelete={() => updateNote(note.id, { trashed: true })}
              onView={() => setModalNote(note)}
            />
          ))}
        </div>
      )}

      {/* Modal */}
      <NoteModal note={modalNote} onClose={() => setModalNote(null)} />
    </div>
  );
}
