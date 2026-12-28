"use client";

import { Textarea } from "@/components/ui/textarea";
import { useState, type KeyboardEvent } from "react";
import { ArrowUp, Image as ImageIcon, Loader2, MessageSquare } from "lucide-react";

type PromptInputProps = {
  mode: "chat" | "image";
  loading?: boolean;
  onSubmit: (prompt: string) => void;
};

export const PromptInput = ({ mode, loading = false, onSubmit }: PromptInputProps) => {
  const [prompt, setPrompt] = useState("");
  const ModeIcon = mode === "image" ? ImageIcon : MessageSquare;
  const canSend = prompt.trim().length > 0 && !loading;

  const send = () => {
    if (!canSend) return;
    onSubmit(prompt.trim());
    setPrompt("");
  };

  const onKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === "Enter" && !event.shiftKey && !event.nativeEvent.isComposing) {
      event.preventDefault();
      send();
    }
  };

  return (
    <div className="mx-auto w-full max-w-3xl">
      <div className="rounded-3xl border border-white/10 bg-[#132725] p-3 shadow-2xl shadow-black/20 transition-colors focus-within:border-teal-300/40 sm:p-4">
        <label className="sr-only" htmlFor={`${mode}-draft`}>
          {mode === "image" ? "Image description" : "Message"}
        </label>
        <Textarea
          id={`${mode}-draft`}
          className="min-h-20 max-h-48 resize-none border-0 bg-transparent px-2 py-2 text-zinc-100 shadow-none placeholder:text-zinc-500 focus-visible:ring-0"
          placeholder={mode === "image" ? "Describe an image…" : "Ask anything…"}
          value={prompt}
          maxLength={4000}
          onChange={(event) => setPrompt(event.target.value)}
          onKeyDown={onKeyDown}
        />
        <div className="flex items-center justify-between gap-2 px-1 pt-2 text-xs text-zinc-400">
          <div className="flex items-center gap-2">
            <ModeIcon className="shrink-0 text-teal-300" size={16} />
            <span>{mode === "image" ? "Image generation" : "AI Assistant"}</span>
          </div>
          <button
            type="button"
            onClick={send}
            disabled={!canSend}
            aria-label={mode === "image" ? "Generate" : "Send"}
            className="flex h-9 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full bg-teal-300 px-4 text-sm font-medium text-[#091414] transition-colors hover:bg-teal-200 disabled:cursor-not-allowed disabled:opacity-40"
          >
            {loading ? (
              <Loader2 className="animate-spin" size={18} />
            ) : (
              <>
                <ArrowUp size={16} />
                {mode === "image" ? "Generate" : "Send"}
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
