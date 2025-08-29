import { useState } from "react";
import { createNote } from "../api/notesApi";

export default function NoteForm({ onNoteCreated }) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const response = await createNote({ title, content });
      onNoteCreated(response.data);
      setTitle("");
      setContent("");
    } catch (err) {
      setError(err.response?.data?.message || "Error creating note");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="note-form">
      <h2 className="form-title">Create Note</h2>
      {error && <p className="text-red-500 mb-2">{error}</p>}

      <input
        type="text"
        placeholder="Title"
        className="input"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <textarea
        placeholder="Content"
        className="input"
        value={content}
        onChange={(e) => setContent(e.target.value)}
      />

      <button type="submit" className="btn-primary">
        ➕ Add Note
      </button>
    </form>
  );
}
