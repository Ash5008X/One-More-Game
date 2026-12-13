# 🎮 One More Game

One More Game is a browser-based gaming platform built with **Next.js 16 (App Router)**, **React 19**, **MongoDB / Mongoose**, and **Unity WebGL**, designed to bring together casual and competitive games in one place.

Instead of downloading individual games, players can instantly launch games in their browser, compete with friends, climb leaderboards, unlock achievements, and build a personal game library.

---

## ✨ Features

- 🎮 Browser-based games powered by Unity WebGL
- 🌍 Single-player and multiplayer experiences
- 🏆 Game-specific leaderboards
- 🏅 Achievement system
- 📚 Personal game library
- 🔍 Discover new games
- 👥 Friend system
- 🔔 Notifications
- 🔐 JWT Authentication with MongoDB & Mongoose

---

## 🛠 Tech Stack

- **Framework:** Next.js 16 (App Router, JavaScript)
- **UI:** React 19 + CSS
- **Database:** MongoDB + Mongoose
- **Authentication:** JWT (`jsonwebtoken`) + `bcryptjs`
- **Game Engine:** Unity WebGL (`games/Chessmate`)

---

## 📁 Project Structure

```text
one-more-game/
├── games/
│   └── Chessmate/            # Unity WebGL source project
├── public/
│   ├── images/               # Game & UI artwork
│   ├── logos/                # Brand logos
│   ├── favicon.svg
│   └── icons.svg
├── src/
│   ├── app/
│   │   ├── layout.js
│   │   ├── page.js           # Home (/)
│   │   ├── globals.css
│   │   ├── auth/page.js      # Auth (/auth)
│   │   ├── dashboard/page.js # Dashboard (/dashboard)
│   │   ├── discover/page.js  # Discover (/discover)
│   │   ├── library/page.js   # Library (/library)
│   │   ├── leaderboards/page.js # Leaderboards (/leaderboards)
│   │   ├── achievements/page.js # Achievements (/achievements)
│   │   └── api/
│   │       ├── health/route.js
│   │       └── auth/
│   │           ├── login/route.js
│   │           ├── register/route.js
│   │           └── me/route.js
│   ├── components/
│   ├── context/
│   ├── hooks/
│   ├── lib/
│   ├── models/
│   ├── services/
│   └── utils/
├── .env.example
├── eslint.config.mjs
├── jsconfig.json
├── next.config.js
└── package.json
```

---

## 🚀 Getting Started

1. **Install dependencies**

```bash
npm install
```

2. **Configure environment variables**

Copy `.env.example` to `.env.local` (or `.env`) and fill in your values:

```env
MONGO_URI=mongodb://localhost:27017/one-more-game
JWT_SECRET=replace-with-your-jwt-secret
NEXT_PUBLIC_API_URL=/api
NODE_ENV=development
```

3. **Run the development server**

```bash
npm run dev
```

4. **Lint, build, and start production server**

```bash
npm run lint
npm run build
npm start
```

---

## 📄 License

This project is licensed under the MIT License.
