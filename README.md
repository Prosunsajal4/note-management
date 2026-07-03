# Note Management System

A full-stack notes management application built with Next.js, MongoDB, and NextAuth.js.

## Features

- User authentication (register/login)
- Create, edit, and delete notes
- Organize notes by categories (Personal, Work, Ideas, Todo, Other)
- Pin important notes
- Search notes by title or content
- Color customization for notes
- Responsive design

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Create `.env.local` file with your MongoDB connection string:
   ```
   MONGODB_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/<dbname>
   NEXTAUTH_SECRET=your-secret-key-here
   NEXTAUTH_URL=http://localhost:3000
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000)

## Deploy to Vercel

1. Push to GitHub
2. Import project in Vercel
3. Add environment variables in Vercel dashboard
4. Deploy
