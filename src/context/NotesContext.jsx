import { createContext, useContext, useState, useEffect } from "react";
import API from "../api/axios";
import toast from "react-hot-toast";

const NotesContext = createContext();

export const NotesProvider = ({ children }) => {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // 📌 GET NOTES
  const fetchNotes = async () => {
    setLoading(true);
    try {
      const res = await API.get("/notes");
      setNotes(res.data);
    } catch (err) {
      setError("Error fetching notes");
      toast.error("Failed to load notes ❌");
    } finally {
      setLoading(false);
    }
  };

  // 📌 CREATE NOTE
  const createNote = async (note) => {
    setLoading(true);
    try {
      const res = await API.post("/notes", {
        ...note,
        createdAt: new Date(),
        updatedAt: new Date()
      });

      setNotes(prev => [...prev, res.data]); // ✅ safer update
      toast.success("Note created ✅");
    } catch (err) {
      setError("Error creating note");
      toast.error("Create failed ❌");
    } finally {
      setLoading(false);
    }
  };

  // 📌 UPDATE NOTE
  const updateNote = async (id, updates) => {
    setLoading(true);
    try {
      const res = await API.patch(`/notes/${id}`, {
        ...updates,
        updatedAt: new Date()
      });

      setNotes(prev =>
        prev.map(n => (n.id === id ? res.data : n))
      );
      toast.success("Updated ✅");
    } catch (err) {
      setError("Error updating");
      toast.error("Update failed ❌");
    } finally {
      setLoading(false);
    }
  };

  // 📌 DELETE NOTE
  const deleteNote = async (id) => {
    setLoading(true);
    try {
      await API.delete(`/notes/${id}`);

      setNotes(prev => prev.filter(n => n.id !== id));
      toast.success("Deleted 🗑️");
    } catch (err) {
      setError("Error deleting");
      toast.error("Delete failed ❌");
    } finally {
      setLoading(false);
    }
  };

  // 📌 ARCHIVE TOGGLE
  const toggleArchive = async (id) => {
    const note = notes.find(n => n.id === id);
    if (!note) return; // ✅ safety

    try {
      const res = await API.patch(`/notes/${id}`, {
        archived: !note.archived
      });

      setNotes(prev =>
        prev.map(n => (n.id === id ? res.data : n))
      );

      toast.success(note.archived ? "Unarchived 📂" : "Archived 📦");
    } catch (err) {
      setError("Error archiving");
      toast.error("Archive failed ❌");
    }
  };

  // 📌 SEARCH
  const searchNotes = (query) => {
    return notes.filter(n =>
      n.title.toLowerCase().includes(query.toLowerCase())
    );
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  return (
    <NotesContext.Provider
      value={{
        notes,
        loading,
        error,
        createNote,
        updateNote,
        deleteNote,
        toggleArchive,
        searchNotes,
        fetchNotes
      }}
    >
      {children}
    </NotesContext.Provider>
  );
};

export const useNotes = () => useContext(NotesContext);