export default function NoteList({ notes }) {
  if (!notes.length) {
    return <p className="text-center text-gray-400">No notes found.</p>;
  }

  return (
    <div className="space-y-3">
      {notes.map((note) => (
        <div key={note.id} className="note-card">
          <h3 className="note-title">{note.title}</h3>
          <p className="note-content">{note.content}</p>
          <small className="note-date">
            {new Date(note.createdAt).toLocaleString()}
          </small>
        </div>
      ))}
    </div>
  );
}
