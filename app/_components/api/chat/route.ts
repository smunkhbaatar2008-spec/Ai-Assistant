type ChatMessage = {
  role: "user" | "assistant";
  content: string;
};

export async function MESSAGE(request: Request) {
  const { messages } = (await request.json()) as { messages: ChatMessage[] };

  if (!Array.isArray(messages) || messages.length === 0) {
    return Response.json({ error: "No Message", status: 400 });
  }
  const history = messages.slice(-20).filter((m) => (m.role === "user" || m.role === "assistant") && typeof m.content === "string");
}
