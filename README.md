# Metawurks AI Chat UI

A functional chat interface built with **Next.js (App Router)**, **TypeScript**, and **Tailwind CSS** as part of the Metawurks Internship Programme — Task 1.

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
git clone <your-repo-url>
cd chat-ui

# Install dependencies
npm install

# Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Deployed Application

> **Live URL:** _Add your Vercel URL here after deployment_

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
| Auto-scroll on new message | Used `useEffect` watching `messages` + `isLoading`, calls `scrollIntoView` via a ref attached to a sentinel `div` |
| Textarea auto-resize | Set `height: auto` then `height: scrollHeight` on every input event, capped at 160 px |
| Keeping input cleared after send | Reset state to `""` inside `handleSend` before the async call completes |
| Type-safe API response | Cast `response.json()` to `{ message?: string; error?: string }` to avoid implicit `any` |



```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
