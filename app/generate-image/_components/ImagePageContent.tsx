"use client";

import { useState } from "react";
import { Download, Image as ImageIcon, Loader2 } from "lucide-react";
import { PromptInput } from "../../_components";

export const ImagePageContent = () => {
  const [image, setImage] = useState<string | null>(null);
  const [lastPrompt, setLastPrompt] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const generate = async (prompt: string) => {
    setLoading(true);
    setError(null);
    setLastPrompt(prompt);
    try {
      const res = await fetch("/api/generate-image", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Request failed");
      setImage(data.image);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-0 flex-1 overflow-y-auto bg-[#091414] px-5 py-8 sm:px-8 sm:py-10">
      <div className="mx-auto grid w-full max-w-6xl gap-10 lg:grid-cols-[minmax(18rem,0.8fr)_minmax(0,1.2fr)] lg:items-start">
        <section className="space-y-5">
          <div>
            <p className="text-sm font-medium text-teal-300">Image studio</p>
            <h1 className="mt-2 text-4xl font-semibold tracking-tight sm:text-5xl">Bring an idea to life.</h1>
            <p className="mt-3 max-w-lg leading-7 text-zinc-400">Describe a scene, subject, or style.</p>
          </div>
          <PromptInput mode="image" loading={loading} onSubmit={generate} />
          {error && <p className="rounded-2xl border border-red-400/30 bg-red-400/10 px-4 py-3 text-sm text-red-200">{error}</p>}
        </section>

        <section className="min-w-0 space-y-4">
          <h2 className="text-lg font-semibold">Current image</h2>
          <div className="grid min-h-80 place-items-center overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] p-4 sm:min-h-[40rem]">
            {loading ? (
              <div className="space-y-3 text-center text-zinc-400">
                <Loader2 className="mx-auto animate-spin text-teal-300" size={28} />
                <p>Generating…</p>
              </div>
            ) : image ? (
              <img src={image} alt={lastPrompt} className="max-h-[48rem] min-h-[24rem] w-full rounded-2xl object-contain sm:min-h-[36rem]" />
            ) : (
              <div className="max-w-sm space-y-3 text-center">
                <div className="mx-auto grid size-12 place-items-center rounded-2xl border border-teal-300/20 bg-teal-300/10">
                  <ImageIcon className="text-teal-300" size={22} />
                </div>
                <p className="font-medium text-zinc-200">No image yet</p>
                <p className="text-sm leading-6 text-zinc-500">Your generated image will appear here.</p>
              </div>
            )}
             {image && !loading && (
            <a
              href={image}
              download="ai-image.png"
              className="ml-auto flex w-fit items-center justify-center gap-1.5 rounded-xl bg-cyan-500 px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-cyan-400"
            >
              <Download size={14} /> Download
            </a>
          )}
          </div>
         
        </section>
      </div>
    </main>
  );
};
