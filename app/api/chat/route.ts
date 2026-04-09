import { NextRequest, NextResponse } from "next/server";

const mockResponses = [
  "That's an interesting question! As a mock AI, I'm still learning, but I can tell you that the real Metawurks AI will be much more powerful once integrated with RAG capabilities.",
  "Great point! I appreciate you sharing that with me. In a production environment, I'd analyze your input using advanced language models to give a more tailored response.",
  "Thanks for your message! I'm currently running in mock mode, but the architecture powering this chat is exactly what will drive our AI agents in the future.",
  "Absolutely! Building this kind of interface is foundational to how modern AI products work. Frontend and backend working hand-in-hand is the key.",
  "I understand what you're saying. Once real AI is integrated here, responses will be context-aware and grounded in your knowledge base through RAG.",
  "That's a fascinating topic! Mock me can only scratch the surface, but the real AI will have deep knowledge to discuss this thoroughly.",
  "Nice one! I'm just a placeholder for now, but I appreciate the conversation. The team at Metawurks is building something exciting behind the scenes.",
  "Interesting! Every message you send here helps demonstrate how seamlessly the UI communicates with the backend — which is exactly the goal of this task.",
];

function getRandomResponse(userMessage: string): string {
  // Occasionally echo the message for variety
  if (userMessage.length < 20 && Math.random() < 0.3) {
    return `You said: "${userMessage}" — noted! The real AI will have a much smarter reply for you.`;
  }
  const index = Math.floor(Math.random() * mockResponses.length);
  return mockResponses[index];
}

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { message } = body as { message?: string };

    if (!message || typeof message !== "string" || message.trim() === "") {
      return NextResponse.json(
        { error: "Message is required." },
        { status: 400 }
      );
    }

    // Simulate thinking time (1–2 seconds)
    const thinkingTime = Math.floor(Math.random() * 1000) + 1000;
    await delay(thinkingTime);

    const response = getRandomResponse(message.trim());

    return NextResponse.json(
      { message: response },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { error: "Failed to process your request." },
      { status: 500 }
    );
  }
}
