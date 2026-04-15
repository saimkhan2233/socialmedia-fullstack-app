# SocialWave

A React + Tailwind social media app inspired by Facebook, with responsive feed pages, auth screens, editable profiles, image posting, and shared comments.

## Stack

- React with Vite
- Tailwind CSS
- Firebase
- Cloudinary

## Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Copy `.env.example` to `.env` and add your Firebase and Cloudinary values.

3. Start the app:

   ```bash
   npm run dev
   ```

## Features

- Responsive centered layout with sidebars on large screens
- Login and signup pages
- Editable profile name and profile image
- Photo posting from desktop or mobile device storage
- Shared post comments and likes through Firebase when configured
- Demo mode fallback with local storage when `.env` is not filled yet
