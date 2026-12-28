"use client";

import { useEffect, useRef, useState } from "react";
import { Orbit } from "lucide-react";
import { PromptInput } from "./PromptInput";
import { Welcome } from "./Welcome";

type ChatMessage = { role: "user" | "assistant"; content: string };

export const Chat = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const send = async (prompt: string) => {
    const next: ChatMessage[] = [...messages, { role: "user", content: prompt }];
    setMessages(next);
    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: next }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Request failed");
      setMessages([...next, { role: "assistant", content: data.reply }]);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const input = <PromptInput mode="chat" loading={loading} onSubmit={send} />;

  if (messages.length === 0) {
    return (
      <main className="relative isolate flex min-h-0 min-w-0 flex-1 flex-col overflow-y-auto bg-[#091414]">
        <Welcome>{input}</Welcome>
      </main>
    );
  }

  return (
    <main className="flex min-h-0 flex-1 flex-col bg-[#091414]">
      <div className="min-h-0 flex-1 overflow-y-auto px-5 py-8 sm:px-8">
        <div className="mx-auto flex w-full max-w-3xl flex-col gap-6">
          {messages.map((m, i) =>
            m.role === "user" ? (
              <div key={i} className="ml-auto max-w-[85%] rounded-3xl bg-[#1a3532] px-5 py-3 leading-7 whitespace-pre-wrap">
                {m.content}
              </div>
            ) : (
              <div key={i} className="flex gap-3">
                <Orbit className="mt-1 size-5 shrink-0 text-teal-300" />
                <div className="min-w-0 leading-7 whitespace-pre-wrap text-zinc-200">{m.content}</div>
              </div>
            ),
          )}
          {loading && (
            <div className="flex items-center gap-3 text-zinc-400">
              <Orbit className="size-5 shrink-0 animate-spin text-teal-300" />
              <span>Thinking…</span>
            </div>
          )}
          {error && <p className="rounded-2xl border border-red-400/30 bg-red-400/10 px-4 py-3 text-sm text-red-200">{error}</p>}
          <div ref={bottomRef} />
        </div>
      </div>
      <div className="shrink-0 px-5 pb-6 sm:px-8">{input}</div>
    </main>
  );
};
