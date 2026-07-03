import { format } from 'date-fns'

const categoryColors = {
  personal: '#6366f1',
  work: '#f59e0b',
  ideas: '#10b981',
  todo: '#ef4444',
  other: '#8b5cf6',
}

export default function NoteCard({ note, onEdit, onDelete, onTogglePin }) {
  return (
    <div className="note-card" style={{ borderTopColor: categoryColors[note.category] || '#6366f1' }}>
      <div className="note-header">
        <span className="note-category">{note.category}</span>
        <div className="note-actions">
          <button
            onClick={() => onTogglePin(note)}
            className={`icon-btn ${note.pinned ? 'pinned' : ''}`}
            title={note.pinned ? 'Unpin' : 'Pin'}
          >
            📌
          </button>
          <button onClick={() => onEdit(note)} className="icon-btn" title="Edit">
            ✏️
          </button>
          <button onClick={() => onDelete(note._id)} className="icon-btn delete" title="Delete">
            🗑️
          </button>
        </div>
      </div>

      <h3 className="note-title">{note.title}</h3>
      <p className="note-content">{note.content}</p>

      <div className="note-footer">
        <span className="note-date">
          {format(new Date(note.updatedAt), 'MMM d, yyyy')}
        </span>
      </div>
    </div>
  )
}
