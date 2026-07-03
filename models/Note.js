import mongoose from 'mongoose'

const NoteSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Please provide a title'],
      maxlength: [100, 'Title cannot be more than 100 characters'],
    },
    content: {
      type: String,
      required: [true, 'Please provide content'],
    },
    category: {
      type: String,
      enum: ['personal', 'work', 'ideas', 'todo', 'other'],
      default: 'personal',
    },
    color: {
      type: String,
      default: '#ffffff',
    },
    pinned: {
      type: Boolean,
      default: false,
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
  },
  {
    timestamps: true,
  }
)

NoteSchema.index({ title: 'text', content: 'text' })

export default mongoose.models.Note || mongoose.model('Note', NoteSchema)
