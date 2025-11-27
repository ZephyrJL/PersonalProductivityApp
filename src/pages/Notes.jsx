import NoteCard from "../components/NoteCard"
import { useEffect, useState } from "react"
import { readStorage, writeStorage } from "../utils/storage"

const DEFAULT = { notes: [], tasks: [], tags: [], version: 1 }

export default function Notes() {
    

    const [notes, setNotes] = useState(() => {
        const data = readStorage()
        return data?.notes ?? []
    })
    
    useEffect(() => {
        //If no data exists, seed with default
        if (!readStorage()) writeStorage(DEFAULT)
    }, [])

    // Phase 2 handlers
    function handleAdd(e) {
        e.preventDefault();

        const form = e.target
        const title = e.target.title.value.trim()
        const content = e.target.content.value.trim()

        if (!title && !content) return;
        const newNote = {
            id: Date.now(),
            title,
            content,
            tags: [],
            createdAt: Date.now(),
            updatedAt: Date.now()
        }
        setNotes(prev => [...prev, newNote])
        form.reset()
    }
    
    function editNote(id, updates) {
        setNotes(prev => 
            prev.map(n => (n.id === id ? { ...n, ...updates, updatedAt: Date.now() } : n))
        )
    }

    function deleteNote(id) {
        setNotes(prev => prev.filter(n => n.id !== id))
    }

    useEffect(() => {
        const existing = readStorage() || DEFAULT
        writeStorage({...existing, notes })
    }, [notes])
    
    return (
        <div style={{padding: "1rem"}}>
            <h1>Notes</h1>

            

            <form onSubmit={handleAdd} style={{ marginBottom : "1rem" }}>
                <input 
                    name="title" 
                    placeholder="Title"
                    style={{ display: "block", marginBottom: "0.5rem" }} 
                />
                <textarea 
                    name="content" 
                    placeholder="Write your note :)" 
                    style={{ display: "block", marginBottom: "0.5rem" }}
                />
                <button type="submit">Add Note</button>
            </form>

            {notes.length === 0 ? (
                <p>No notes yet, add one!</p>
            ) : (
                notes.map(note => (
                    <div
                        key={note.id}
                        style={{
                            border:"1px solid #ccc",
                            padding: "1rem",
                            marginBottom: "1rem"
                        }}
                    >
                        <h3>{note.title}</h3>
                        <p>{note.content}</p>

                        <button onClick={() => deleteNote(note.id)}>Delete</button>

                        <button
                            onClick={() => 
                                editNote(note.id, {
                                    title: prompt("New title:", note.title),
                                    content: prompt("New content:", note.content)
                                })
                            } 
                        >
                            Edit
                        </button>
                    </div>
                ))
            )}
        </div>
        
    )
}