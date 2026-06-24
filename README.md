# Naija Daily Helper

A modern, production-ready SaaS platform built for Nigerians. Features real-time tools for finance, education, utilities, and AI assistance — all powered by Next.js 15+ and Firebase.

## Tech Stack

- **Next.js 15+** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **Firebase** (Auth + Firestore)
- **Framer Motion** (Animations)
- **Lucide React** (Icons)

## Features

- **Authentication**: Email/Password + Google Sign-In with Firebase Auth
- **Tools Dashboard**: 12+ utility tools with search and category filtering
- **Firestore Integration**: User data, tool usage tracking, saved results
- **Responsive Design**: Mobile-first glassmorphism UI
- **Dark Mode**: Deep navy/charcoal theme with emerald accents
- **Protected Routes**: Dashboard requires authentication

## Pages

| Route | Description |
|-------|-------------|
| `/` | Landing page with hero, stats, tools, testimonials, FAQ |
| `/tools` | Full tools directory with search & category filters |
| `/about` | Company mission, values, timeline |
| `/contact` | Contact form with info cards |
| `/auth/login` | Email/Password + Google login |
| `/auth/register` | Account creation |
| `/dashboard` | Protected user dashboard with activity |

## Setup Instructions

### 1. Install Dependencies

```bash
cd naija-daily-helper
npm install
```

### 2. Configure Firebase

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a new project
3. Enable **Authentication** (Email/Password + Google)
4. Enable **Firestore Database**
5. Copy your config values to `.env.local`

### 3. Environment Variables

Create `.env.local`:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your-project-id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=123456789
NEXT_PUBLIC_FIREBASE_APP_ID=1:123456789:web:abcdef
NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID=G-XXXXXXXXXX
```

### 4. Firebase Firestore Rules

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
    match /tools_usage/{docId} {
      allow read, write: if request.auth != null;
    }
    match /saved_data/{docId} {
      allow read, write: if request.auth != null;
    }
  }
}
```

### 5. Run the App

```bash
npm run dev
# Open http://localhost:3000
```

### 6. Build for Production

```bash
npm run build
```

## Firebase Database Structure

**users** (collection)
- `name` (string)
- `email` (string)
- `createdAt` (timestamp)

**tools_usage** (collection)
- `userId` (string)
- `toolName` (string)
- `timestamp` (timestamp)
- `metadata` (map)

**saved_data** (collection)
- `userId` (string)
- `type` (string)
- `data` (map)
- `createdAt` (timestamp)

## Design System

- **Primary**: `#8cf8b7` (Emerald green)
- **Background**: `#111415` (Deep charcoal)
- **Surface**: `#1d2021` (Elevated dark)
- **Typography**: Inter (body) + JetBrains Mono (labels)
- **Glass Cards**: `rgba(22, 31, 48, 0.6)` with backdrop blur

## License

MIT License - Built for Nigerians, by Nigerians.
