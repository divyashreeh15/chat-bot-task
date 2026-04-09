# Metawurks AI Chat UI

A functional chat interface built with **Next.js (App Router)**, **TypeScript**, and **Tailwind CSS** as part of the Metawurks Internship Programme — Task 1.

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/divyashreeh15/chat-bot-task)

## Project Description

This application provides a clean, responsive chat UI that mimics the look and feel of a real AI chatbot. It uses a **mock backend** (a Next.js API route) to simulate AI responses with a realistic thinking delay. The architecture is designed to be a drop-in foundation for integrating real AI agents and RAG capabilities later.

### Features

- Real-time chat interface with user & bot messages
- Animated typing indicator while waiting for response
- Auto-scroll to the latest message
- Enter to send / Shift+Enter for new lines
- Clear chat button
- Responsive design (desktop & mobile)
- Fade-in animation for new messages
- Error handling for failed API calls
- Dark mode support (follows OS preference)

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Deployment:** Vercel

## Project Structure

```
chat-ui/
├── app/
│   ├── api/
│   │   └── chat/
│   │       └── route.ts      # Mock chatbot API endpoint
│   ├── globals.css           # Global styles & animations
│   ├── layout.tsx            # Root layout
│   └── page.tsx              # Main page with state management
├── components/
│   ├── ChatWindow.tsx        # Container component (header + messages + input)
│   ├── Message.tsx           # Individual message bubble component
│   └── InputArea.tsx         # Text input + send button component
└── README.md
```

## How to Run Locally

**Prerequisites:** Node.js 18+, npm

```bash
# Clone the repository
git clone https://github.com/divyashreeh15/chat-bot-task.git
cd chat-bot-task

# Install dependencies
npm install

# Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Deployed Application

> **Live URL:** _https://chat-bot-task.vercel.app_ _(update after first deploy)_

## Deploying to Vercel

This project is configured for zero-config deployment on Vercel. Every push to the `main` branch triggers an automatic re-deploy.

### Steps

1. Go to [vercel.com](https://vercel.com) and sign in with your GitHub account.
2. Click **"Add New Project"**.
3. Import the **`divyashreeh15/chat-bot-task`** repository.
4. Leave all settings at their defaults — Vercel auto-detects Next.js.
5. Click **"Deploy"**.

That's it. Vercel will build and host the app, and give you a live HTTPS URL.

### Automatic deployments

| Branch | Action |
|---|---|
| `main` | Production deploy |
| Any other branch | Preview deploy (separate URL) |

No environment variables are needed for this mock version.

## How It Works

1. The user types a message and presses Enter (or clicks Send).
2. The message is immediately added to the chat via React `useState`.
3. A loading/typing indicator appears.
4. A `POST /api/chat` request is sent with the message.
5. The API route waits 1–2 seconds (simulated thinking), then returns a mock response.
6. The bot message is added to the chat and the indicator is hidden.
7. The message list auto-scrolls to the bottom via `useEffect` + a ref.

## API Reference

### `POST /api/chat`

**Request body:**
```json
{ "message": "Hello!" }
```

**Response:**
```json
{ "message": "That is an interesting question! As a mock AI..." }
```

Returns HTTP 400 if the message is empty, HTTP 500 on server errors.

## Challenges & Solutions

| Challenge | Solution |
|---|---|
| Auto-scroll on new message | Used `useEffect` watching `messages` + `isLoading`, calls `scrollIntoView` via a ref on a sentinel `div` |
| Textarea auto-resize | Set `height: auto` then `height: scrollHeight` on every input event, capped at 160 px |
| Keeping input cleared after send | Reset state to `""` inside `handleSend` before the async call completes |
| Type-safe API response | Cast `response.json()` to `{ message?: string; error?: string }` to avoid implicit `any` |
