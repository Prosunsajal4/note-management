import { getServerSession } from 'next-auth/next'
import { authOptions } from '../auth/[...nextauth]'
import dbConnect from '../../../lib/mongodb'
import Note from '../../../models/Note'

export default async function handler(req, res) {
  const session = await getServerSession(req, res, authOptions)

  if (!session) {
    return res.status(401).json({ message: 'Not authenticated' })
  }

  await dbConnect()

  const { id } = req.query

  switch (req.method) {
    case 'PUT':
      try {
        const note = await Note.findOneAndUpdate(
          { _id: id, user: session.user.id },
          req.body,
          { new: true, runValidators: true }
        )

        if (!note) {
          return res.status(404).json({ success: false, message: 'Note not found' })
        }

        res.status(200).json({ success: true, data: note })
      } catch (error) {
        res.status(400).json({ success: false, message: error.message })
      }
      break

    case 'DELETE':
      try {
        const note = await Note.findOneAndDelete({ _id: id, user: session.user.id })

        if (!note) {
          return res.status(404).json({ success: false, message: 'Note not found' })
        }

        res.status(200).json({ success: true, data: {} })
      } catch (error) {
        res.status(400).json({ success: false, message: error.message })
      }
      break

    default:
      res.status(405).json({ message: 'Method not allowed' })
  }
}
