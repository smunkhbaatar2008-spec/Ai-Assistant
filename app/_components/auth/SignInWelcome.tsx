import { Orbit } from "lucide-react";
import { SignInButton, SignUpButton } from "@clerk/nextjs";

export const SignInWelcome = () => (
  <div className="flex min-h-dvh flex-col bg-[#091414]">
    <header className="flex h-14 shrink-0 items-center gap-2 border-b border-white/10 bg-[#102322] px-4 font-semibold sm:px-6">
      <Orbit className="size-5 text-teal-300" strokeWidth={2} />
      <span>AI Assistant</span>
    </header>

    <main className="grid flex-1 place-items-center px-6 text-center">
      <section className="max-w-md">
        <div className="mb-6 flex justify-center">
          <div className="grid size-12 place-items-center rounded-2xl border border-teal-300/20 bg-teal-300/10">
            <Orbit className="size-6 shrink-0 text-teal-300" strokeWidth={2} />
          </div>
        </div>

        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">Welcome to AI Assistant</h1>
        <p className="mt-4 leading-7 text-zinc-300">Sign in to chat with your AI assistant and create images.</p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <SignInButton mode="modal">
            <button className="h-11 cursor-pointer rounded-full bg-teal-300 px-6 text-sm font-semibold text-[#091414] transition-colors hover:bg-teal-200">
              Sign in
            </button>
          </SignInButton>
          <SignUpButton mode="modal">
            <button className="h-11 cursor-pointer rounded-full border border-white/15 px-6 text-sm font-semibold text-zinc-100 transition-colors hover:bg-white/10">
              Create account
            </button>
          </SignUpButton>
        </div>
      </section>
    </main>
  </div>
);
