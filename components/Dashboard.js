import { useState, useEffect, useCallback } from 'react'
import { useSession, signOut } from 'next-auth/react'
import NoteCard from './NoteCard'
import NoteModal from './NoteModal'
import SearchBar from './SearchBar'

export default function Dashboard() {
  const { data: session } = useSession()
  const [notes, setNotes] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [category, setCategory] = useState('all')
  const [showModal, setShowModal] = useState(false)
  const [editingNote, setEditingNote] = useState(null)

  const fetchNotes = useCallback(async () => {
    try {
      const params = new URLSearchParams()
      if (searchTerm) params.append('search', searchTerm)
      if (category !== 'all') params.append('category', category)

      const res = await fetch(`/api/notes?${params.toString()}`)
      const data = await res.json()

      if (data.success) {
        setNotes(data.data)
      }
    } catch (error) {
      console.error('Failed to fetch notes:', error)
    } finally {
      setLoading(false)
    }
  }, [searchTerm, category])

  useEffect(() => {
    fetchNotes()
  }, [fetchNotes])

  const handleSave = async (noteData) => {
    try {
      if (editingNote) {
        const res = await fetch(`/api/notes/${editingNote._id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(noteData),
        })
        const data = await res.json()
        if (data.success) {
          setNotes(notes.map(n => n._id === editingNote._id ? data.data : n))
        }
      } else {
        const res = await fetch('/api/notes', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(noteData),
        })
        const data = await res.json()
        if (data.success) {
          setNotes([data.data, ...notes])
        }
      }
      setShowModal(false)
      setEditingNote(null)
    } catch (error) {
      console.error('Failed to save note:', error)
    }
  }

  const handleDelete = async (id) => {
    if (!confirm('Are you sure you want to delete this note?')) return

    try {
      const res = await fetch(`/api/notes/${id}`, { method: 'DELETE' })
      const data = await res.json()
      if (data.success) {
        setNotes(notes.filter(n => n._id !== id))
      }
    } catch (error) {
      console.error('Failed to delete note:', error)
    }
  }

  const handleTogglePin = async (note) => {
    try {
      const res = await fetch(`/api/notes/${note._id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ pinned: !note.pinned }),
      })
      const data = await res.json()
      if (data.success) {
        setNotes(notes.map(n => n._id === note._id ? data.data : n))
      }
    } catch (error) {
      console.error('Failed to toggle pin:', error)
    }
  }

  const handleEdit = (note) => {
    setEditingNote(note)
    setShowModal(true)
  }

  return (
    <div className="dashboard">
      <header className="header">
        <div className="header-content">
          <h1>My Notes</h1>
          <div className="header-actions">
            <span className="user-name">{session?.user?.name}</span>
            <button onClick={() => signOut()} className="btn btn-secondary">
              Sign Out
            </button>
          </div>
        </div>
      </header>

      <main className="main-content">
        <div className="toolbar">
          <SearchBar
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
          />

          <div className="toolbar-actions">
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="category-select"
            >
              <option value="all">All Categories</option>
              <option value="personal">Personal</option>
              <option value="work">Work</option>
              <option value="ideas">Ideas</option>
              <option value="todo">Todo</option>
              <option value="other">Other</option>
            </select>

            <button
              onClick={() => { setEditingNote(null); setShowModal(true) }}
              className="btn btn-primary"
            >
              + New Note
            </button>
          </div>
        </div>

        {loading ? (
          <div className="loading">
            <div className="spinner"></div>
          </div>
        ) : notes.length === 0 ? (
          <div className="empty-state">
            <h2>No notes yet</h2>
            <p>Create your first note to get started!</p>
            <button
              onClick={() => setShowModal(true)}
              className="btn btn-primary"
            >
              + Create Note
            </button>
          </div>
        ) : (
          <div className="notes-grid">
            {notes.map((note) => (
              <NoteCard
                key={note._id}
                note={note}
                onEdit={handleEdit}
                onDelete={handleDelete}
                onTogglePin={handleTogglePin}
              />
            ))}
          </div>
        )}
      </main>

      {showModal && (
        <NoteModal
          note={editingNote}
          onSave={handleSave}
          onClose={() => { setShowModal(false); setEditingNote(null) }}
        />
      )}
    </div>
  )
}
