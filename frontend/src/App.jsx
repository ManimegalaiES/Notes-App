import { useEffect, useState } from "react";
import NoteForm from "./components/NoteForm";
import NoteList from "./components/NoteList";
import Pagination from "./components/Pagination";
import { getNotes } from "./api/notesApi";
import "./index.css";

function App() {
  const [notes, setNotes] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [error, setError] = useState("");

  const fetchNotes = async (pageNum = 1) => {
    try {
      const res = await getNotes(pageNum, 5);
      setNotes(res.data);
      setTotalPages(res.pagination.pages);
      setPage(res.pagination.page);
    } catch (err) {
      setError("Failed to fetch notes");
    }
  };

  useEffect(() => {
    fetchNotes(page);
  }, [page]);

  const handleNoteCreated = () => {
    fetchNotes(1); // refresh to page 1 after adding note
  };

  return (
    <div className="app-wrapper">
      <div className="app-card">
        <h1 className="app-title">📝 Notes App</h1>

        <NoteForm onNoteCreated={handleNoteCreated} />

        {error && <p className="text-red-500 text-center mb-4">{error}</p>}

        <NoteList notes={notes} />

        <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
      </div>
    </div>
  );
}

export default App;
