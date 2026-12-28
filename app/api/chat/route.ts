import { auth } from "@clerk/nextjs/server";

type ChatMessage = { role: "user" | "assistant"; content: string };

export const POST = async (request: Request) => {
  const { userId } = await auth();
  if (!userId) return Response.json({ error: "Unauthorized" }, { status: 401 });

  const { messages } = (await request.json()) as { messages: ChatMessage[] };

  if (!Array.isArray(messages) || messages.length === 0) {
    return Response.json({ error: "No message" }, { status: 400 });
  }

  const history = messages
    .slice(-20)
    .filter((m) => (m.role === "user" || m.role === "assistant") && typeof m.content === "string")
    .map((m) => ({ role: m.role, content: m.content.slice(0, 4000) }));

  const res = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: process.env.OPENAI_MODEL ?? "gpt-6-luna",
      messages: [
        {
          role: "system",
          content: "You are a helpful assistant. Reply in the same language the user writes in.",
        },
        ...history,
      ],
    }),
  });

  if (!res.ok) {
    console.error(await res.text());
    return Response.json({ error: "AI request failed" }, { status: 500 });
  }

  const data = await res.json();
  const reply: string = data.choices?.[0]?.message?.content ?? "";
  return Response.json({ reply });
};
