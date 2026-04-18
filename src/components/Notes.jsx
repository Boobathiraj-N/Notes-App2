import { useState } from "react";
import { useNotes } from "../context/NotesContext";

export default function Notes() {
  const {
    notes,
    loading,
    createNote,
    updateNote,
    deleteNote,
    toggleArchive
  } = useNotes();

  // 🆕 Add note
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  // ✏️ Edit
  const [editId, setEditId] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [editContent, setEditContent] = useState("");

  // 🔍 Search
  const [query, setQuery] = useState("");

  // 📂 Archive filter
  const [showArchived, setShowArchived] = useState(false);

  // ➕ Add note
  const handleAdd = () => {
    if (!title.trim()) return; // ✅ prevent empty

    createNote({
      title,
      content,
      color: "#bbdefb",
      tags: [],
      archived: false
    });

    setTitle("");
    setContent("");
  };

  // ⏳ Loading
  if (loading) return <h2 style={{ textAlign: "center" }}>⏳ Loading...</h2>;

  // 📂 Filter + Search
  const filteredNotes = notes.filter(n =>
    showArchived ? n.archived : !n.archived
  );

  const finalNotes = filteredNotes.filter(n =>
    n.title.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div style={{ textAlign: "center" }}>

      <h1>Notes App</h1>

      {/* 🔍 Search */}
      <input
        placeholder="Search..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        style={{ margin: "5px" }}
      />

      {/* 📂 Toggle */}
      <button onClick={() => setShowArchived(!showArchived)} style={{ margin: "5px" }}>
        {showArchived ? "Show Active" : "Show Archived"}
      </button>

      <hr />

      {/* ➕ Add */}
      <input
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        style={{ margin: "5px" }}
      />

      <input
        placeholder="Content"
        value={content}
        onChange={(e) => setContent(e.target.value)}
        style={{ margin: "5px" }}
      />

      <button onClick={handleAdd} disabled={loading}>
        Add Note
      </button>

      <hr />

      {/* 📭 Empty */}
      {finalNotes.length === 0 && <h3>No Notes Found 😔</h3>}

      {/* 📋 List */}
      {finalNotes.map(note => (
        <div
          key={note.id}
          style={{
            backgroundColor: note.color,
            border: "1px solid #ccc",
            padding: "15px",
            margin: "10px auto",
            width: "300px",
            borderRadius: "10px",
            boxShadow: "0 2px 5px rgba(0,0,0,0.1)"
          }}
        >
          {editId === note.id ? (
            <>
              {/* ✏️ Edit */}
              <input
                value={editTitle}
                onChange={(e) => setEditTitle(e.target.value)}
                style={{ margin: "5px" }}
              />

              <input
                value={editContent}
                onChange={(e) => setEditContent(e.target.value)}
                style={{ margin: "5px" }}
              />

              <br />

              <button
                onClick={() => {
                  updateNote(note.id, {
                    title: editTitle,
                    content: editContent
                  });
                  setEditId(null);
                }}
                style={{ margin: "5px" }}
              >
                Save
              </button>

              <button
                onClick={() => setEditId(null)}
                style={{ margin: "5px" }}
              >
                Cancel
              </button>
            </>
          ) : (
            <>
              {/* 👁 View */}
              <h3>{note.title}</h3>
              <p>{note.content}</p>

              <button
                onClick={() => {
                  setEditId(note.id);
                  setEditTitle(note.title);
                  setEditContent(note.content);
                }}
                style={{ margin: "5px" }}
              >
                Edit
              </button>
            </>
          )}

          <br />

          {/* 🗑 Delete */}
          <button
            onClick={() => deleteNote(note.id)}
            style={{ margin: "5px" }}
          >
            Delete
          </button>

          {/* 📦 Archive */}
          <button
            onClick={() => toggleArchive(note.id)}
            style={{ margin: "5px" }}
          >
            {note.archived ? "Unarchive" : "Archive"}
          </button>
        </div>
      ))}
    </div>
  );
}