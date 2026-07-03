import dbConnect from '../../../lib/mongodb'
import User from '../../../models/User'

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' })
  }

  await dbConnect()

  const { name, email, password } = req.body

  if (!name || !email || !password) {
    return res.status(400).json({ message: 'Please provide all required fields' })
  }

  const existingUser = await User.findOne({ email })

  if (existingUser) {
    return res.status(400).json({ message: 'User already exists' })
  }

  const user = await User.create({
    name,
    email,
    password,
  })

  res.status(201).json({
    success: true,
    data: { id: user._id, name: user.name, email: user.email },
  })
}
