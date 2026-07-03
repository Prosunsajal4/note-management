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

  switch (req.method) {
    case 'GET':
      try {
        const { search, category } = req.query
        let query = { user: session.user.id }

        if (search) {
          query.$or = [
            { title: { $regex: search, $options: 'i' } },
            { content: { $regex: search, $options: 'i' } },
          ]
        }

        if (category && category !== 'all') {
          query.category = category
        }

        const notes = await Note.find(query).sort({ pinned: -1, updatedAt: -1 })
        res.status(200).json({ success: true, data: notes })
      } catch (error) {
        res.status(400).json({ success: false, message: error.message })
      }
      break

    case 'POST':
      try {
        const note = await Note.create({
          ...req.body,
          user: session.user.id,
        })
        res.status(201).json({ success: true, data: note })
      } catch (error) {
        res.status(400).json({ success: false, message: error.message })
      }
      break

    default:
      res.status(405).json({ message: 'Method not allowed' })
  }
}
