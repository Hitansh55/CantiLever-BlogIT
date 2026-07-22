# CantiLever BlogIT

A modern, responsive, and secure full-stack blogging platform built with React, Vite, Tailwind CSS, and Supabase.

## Features

- **User Authentication**: Secure sign-up and login flows powered by Supabase Auth.
- **Protected Routes**: Centralized route protection ensuring only authenticated users can access the dashboard and post-creation tools.
- **Rich Text Editor**: Create and publish blog posts with an intuitive rich-text interface.
- **Secure Image Uploads**: Upload post cover images directly to Supabase Storage instead of bloating the database with Base64 strings.
- **Interactive Dashboard**: Users can manage their published posts, view liked articles, and access bookmarked content.
- **Row Level Security (RLS)**: Database-level security ensuring users can only modify or delete their own content.

## Tech Stack

- **Frontend**: React (Vite)
- **Styling**: Tailwind CSS, Framer Motion (for animations)
- **Backend & Database**: Supabase (PostgreSQL)
- **Icons**: Lucide React

## Local Development Setup

1. **Clone the repository:**
   ```bash
   git clone https://github.com/Hitansh55/CantiLever-BlogIT.git
   cd CantiLever-BlogIT
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up environment variables:**
   Create a `.env.local` file in the root directory and add your Supabase credentials:
   ```env
   VITE_SUPABASE_URL=https://your-project-url.supabase.co
   VITE_SUPABASE_ANON_KEY=your-anon-key
   ```

4. **Start the development server:**
   ```bash
   npm run dev
   ```

## Security Best Practices Implemented

This project has been audited and secured against common vulnerabilities:
- No hardcoded API keys; all secrets are managed via environment variables.
- Direct database modifications are protected by strict Row Level Security (RLS) policies.
- Authenticaton state is securely verified via `getUser()` on the server side to prevent local JWT spoofing.
- Media uploads are strictly routed through Supabase Storage to prevent database exhaustion.
