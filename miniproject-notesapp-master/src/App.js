import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import NotesPage from "./pages/NotesPage";
import ArchivedPage from "./pages/ArchivedPage";
import TrashPage from "./pages/TrashPage";

export default function App() {
  return (
    <Router>
      <div className="flex min-h-screen bg-gray-100">
        {/* Sidebar */}
        <aside className="w-64 bg-white shadow-md p-6 flex flex-col">
          <h1 className="text-2xl font-bold mb-6">Notes App</h1>
          <nav className="flex flex-col space-y-2">
            <Link
              to="/"
              className="px-4 py-2 rounded-lg hover:bg-gray-200"
            >
              Notes
            </Link>
            <Link
              to="/archived"
              className="px-4 py-2 rounded-lg hover:bg-gray-200"
            >
              Archived
            </Link>
            <Link
              to="/trash"
              className="px-4 py-2 rounded-lg hover:bg-gray-200"
            >
              Trash
            </Link>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-8">
          <Routes>
            <Route path="/" element={<NotesPage />} />
            <Route path="/archived" element={<ArchivedPage />} />
            <Route path="/trash" element={<TrashPage />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}
