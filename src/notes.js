import React, { useState, useEffect, useRef } from "react";

function Notes() {
  const [notes, setNotes] = useState([]);
  const [text, setText] = useState("");
  const [editId, setEditId] = useState(null);
  const [error, setError] = useState("");
  const inputRef = useRef();

  // Load notes from localStorage
  useEffect(() => {
    const savedNotes = JSON.parse(localStorage.getItem("notes"));
    if (savedNotes) setNotes(savedNotes);
    inputRef.current.focus();
  }, []);

  // Save notes to localStorage
  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);

  const addOrUpdateNote = () => {
    if (!text.trim()) {
      setError("Note cannot be empty");
      return;
    }

    if (editId) {
      // Update existing note
      setNotes(
        notes.map((note) =>
          note.id === editId ? { ...note, text } : note
        )
      );
      setEditId(null);
    } else {
      // Add new note
      setNotes([...notes, { id: Date.now(), text }]);
    }

    setText("");
    setError("");
    inputRef.current.focus();
  };

  const editNote = (note) => {
    setText(note.text);
    setEditId(note.id);
    inputRef.current.focus();
  };

  const deleteNote = (id) => {
    const confirmDelete = window.confirm("Are you sure you want to delete?");
    if (confirmDelete) {
      setNotes(notes.filter((note) => note.id !== id));
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      addOrUpdateNote();
    }
  };

  return (
    <div style={styles.container}>
      <h2>📝 Notes App</h2>

      <div style={styles.inputSection}>
        <input
          ref={inputRef}
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={handleKeyPress}
          placeholder="Write a note..."
          style={styles.input}
        />
        <button onClick={addOrUpdateNote} style={styles.button}>
          {editId ? "Update" : "Add"}
        </button>
      </div>

      {error && <p style={styles.error}>{error}</p>}

      <ul style={styles.list}>
        {notes.map((note) => (
          <li key={note.id} style={styles.listItem}>
            <span>{note.text}</span>
            <div>
              <button
                onClick={() => editNote(note)}
                style={styles.editBtn}
              >
                Edit
              </button>
              <button
                onClick={() => deleteNote(note.id)}
                style={styles.deleteBtn}
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: "500px",
    margin: "40px auto",
    padding: "20px",
    textAlign: "center",
    border: "1px solid #ddd",
    borderRadius: "10px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
    fontFamily: "Arial"
  },
  inputSection: {
    display: "flex",
    gap: "10px",
    marginBottom: "15px"
  },
  input: {
    flex: 1,
    padding: "8px"
  },
  button: {
    padding: "8px 12px",
    cursor: "pointer"
  },
  error: {
    color: "red"
  },
  list: {
    listStyle: "none",
    padding: 0
  },
  listItem: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "8px",
    borderBottom: "1px solid #eee"
  },
  editBtn: {
    marginRight: "5px",
    padding: "5px 8px",
    cursor: "pointer"
  },
  deleteBtn: {
    padding: "5px 8px",
    backgroundColor: "red",
    color: "white",
    border: "none",
    cursor: "pointer"
  }
};

export default Notes;