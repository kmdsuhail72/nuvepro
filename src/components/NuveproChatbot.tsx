import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, CheckCircle2, RotateCcw, Send, X } from "lucide-react";
import { QUICK_PROMPTS, generateNuveproReply, type BotReply } from "../data/chatbotKnowledge";
import { navigateTo } from "../lib/router";

type Message = {
  id: string;
  sender: "bot" | "user";
  text: string;
  bullets?: string[];
  actions?: BotReply["actions"];
  showDemoForm?: boolean;
};

const INITIAL_MESSAGE: Message = {
  id: "welcome",
  sender: "bot",
  text: "Hi! I'm the Nuvepro AI Readiness Assistant. Ask me about our 14-Day AI Bootcamp, Cloud Sandboxes, LMS integrations, or schedule a Readiness Demo.",
};

function InlineDemoForm({ onSubmitted }: { onSubmitted: (summary: string) => void }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [focus, setFocus] = useState("14-Day AI Bootcamp Pilot");
  const [done, setDone] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setDone(true);
    onSubmitted(`Request captured for ${name.trim()} (${email.trim()}) — ${focus}.`);
  }

  if (done) {
    return (
      <div className="mt-3 flex items-center gap-2 rounded-xl border border-brand/35 bg-brand/10 px-3 py-2.5 text-xs text-brand-deep">
        <CheckCircle2 className="h-4 w-4 shrink-0 text-brand-deep" />
        <span>Details ready! Continue on Nuvepro&rsquo;s demo calendar below to lock in your slot.</span>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="mt-3 grid gap-2 rounded-2xl border border-border bg-background/90 p-3">
      <input
        type="text"
        required
        placeholder="Your name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="rounded-lg border border-border bg-secondary/70 px-3 py-2 text-xs text-heading placeholder:text-muted-foreground/70 focus:border-brand/60 focus:outline-none"
      />
      <input
        type="email"
        required
        placeholder="Work email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="rounded-lg border border-border bg-secondary/70 px-3 py-2 text-xs text-heading placeholder:text-muted-foreground/70 focus:border-brand/60 focus:outline-none"
      />
      <input
        type="text"
        placeholder="Company (optional)"
        value={company}
        onChange={(e) => setCompany(e.target.value)}
        className="rounded-lg border border-border bg-secondary/70 px-3 py-2 text-xs text-heading placeholder:text-muted-foreground/70 focus:border-brand/60 focus:outline-none"
      />
      <select
        value={focus}
        onChange={(e) => setFocus(e.target.value)}
        className="rounded-lg border border-border bg-background px-3 py-2 text-xs text-heading focus:border-brand/60 focus:outline-none"
      >
        <option>14-Day AI Bootcamp Pilot</option>
        <option>Schedule a Readiness Demo</option>
        <option>Enterprise Sandboxes &amp; Labs</option>
        <option>Skills Validation Assessments</option>
      </select>
      <button type="submit" className="btn-holo-primary rounded-full px-4 py-2 text-xs font-semibold">
        Request Readiness Demo
      </button>
    </form>
  );
}

export function NuveproChatbot() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const [messages, setMessages] = useState<Message[]>([INITIAL_MESSAGE]);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, typing, open]);

  function sendPrompt(text: string) {
    const trimmed = text.trim();
    if (!trimmed || typing) return;

    const userMsg: Message = { id: `u-${Date.now()}`, sender: "user", text: trimmed };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setTyping(true);

    window.setTimeout(() => {
      const reply = generateNuveproReply(trimmed);
      const botMsg: Message = {
        id: `b-${Date.now()}`,
        sender: "bot",
        text: reply.text,
        ...(reply.bullets ? { bullets: reply.bullets } : {}),
        ...(reply.actions ? { actions: reply.actions } : {}),
        ...(reply.showDemoForm ? { showDemoForm: reply.showDemoForm } : {}),
      };
      setMessages((prev) => [...prev, botMsg]);
      setTyping(false);
    }, 260);
  }

  function resetChat() {
    setMessages([INITIAL_MESSAGE]);
    setTyping(false);
  }

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
      {open && (
        <section
          aria-label="Nuvepro AI Readiness Chatbot"
          className="crystal-glass flex h-[540px] max-h-[82vh] w-[calc(100vw-2.5rem)] max-w-[400px] flex-col overflow-hidden rounded-3xl"
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-border bg-background/92 px-4 py-3.5">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-full border border-brand/30 bg-secondary/70">
                <span className="h-2 w-2 rounded-full bg-brand text-primary-foreground" />
              </span>
              <div>
                <p className="font-display text-sm font-medium text-heading">Nuvepro AI Assistant</p>
                <p className="font-mono text-[10px] font-medium uppercase tracking-wider text-muted-foreground">
                  Luminous Readiness Concierge
                </p>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={resetChat}
                aria-label="Reset conversation"
                title="Reset conversation"
                className="flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground transition hover:bg-secondary/70 hover:text-heading"
              >
                <RotateCcw className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close chatbot"
                className="flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground transition hover:bg-secondary/70 hover:text-heading"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div ref={scrollRef} className="flex-1 space-y-3.5 overflow-y-auto bg-background/75 px-4 py-4">
            {messages.map((m) => (
              <div key={m.id} className={`flex ${m.sender === "user" ? "justify-end" : "justify-start"}`}>
                <div
                  className={`max-w-[88%] rounded-2xl px-3.5 py-3 text-xs leading-relaxed sm:text-[13px] ${
                    m.sender === "user"
                      ? "bg-brand font-semibold text-primary-foreground shadow-glow"
                      : "border border-border bg-secondary/70 text-heading"
                  }`}
                >
                  <p>{m.text}</p>

                  {m.bullets && (
                    <ul className="mt-2.5 space-y-1.5 border-t border-border pt-2.5 text-xs text-muted-foreground">
                      {m.bullets.map((b) => (
                        <li key={b} className="flex items-start gap-2">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand text-primary-foreground" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {m.showDemoForm && (
                    <InlineDemoForm
                      onSubmitted={(summary) =>
                        setMessages((prev) => [
                          ...prev,
                          {
                            id: `confirm-${Date.now()}`,
                            sender: "bot",
                            text: `${summary} Our team responds within one business day.`,
                            actions: [
                              { label: "Open Nuvepro Demo Page", href: "https://s5.nuvepro.com/demo/", external: true },
                            ],
                          },
                        ])
                      }
                    />
                  )}

                  {m.actions && (
                    <div className="mt-3 flex flex-wrap gap-2">
                      {m.actions.map((act) => (
                        <a
                          key={act.label}
                          href={act.href}
                          {...(act.external
                            ? { target: "_blank", rel: "noreferrer" }
                            : {
                                onClick: (e: React.MouseEvent<HTMLAnchorElement>) => {
                                  e.preventDefault();
                                  setOpen(false);
                                  navigateTo(act.href);
                                },
                              })}
                          className="inline-flex items-center gap-1 rounded-full border border-brand/35 bg-brand/10 px-3 py-1 font-mono text-[11px] font-medium text-brand-deep transition hover:bg-brand/20"
                        >
                          {act.label}
                          <ArrowUpRight className="h-3 w-3" />
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}

            {typing && (
              <div className="flex justify-start">
                <div className="rounded-2xl border border-border bg-secondary/70 px-4 py-2.5 font-mono text-[11px] text-brand-deep">
                  Synthesizing response...
                </div>
              </div>
            )}
          </div>

          {/* Quick Prompt Chips */}
          <div className="flex gap-1.5 overflow-x-auto border-t border-border bg-background/92 px-3 py-2">
            {QUICK_PROMPTS.map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => sendPrompt(q)}
                className="shrink-0 rounded-full border border-border2 bg-secondary/70 px-3 py-1 font-mono text-[10px] font-medium text-muted-foreground transition hover:border-brand/45 hover:text-heading"
              >
                {q}
              </button>
            ))}
          </div>

          {/* Input */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendPrompt(input);
            }}
            className="flex items-center gap-2 border-t border-border bg-background px-3 py-2.5"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about AI Bootcamp, Sandboxes, or Demo..."
              className="flex-1 bg-transparent px-2 py-1.5 text-xs text-heading placeholder:text-muted-foreground/70 focus:outline-none sm:text-sm"
            />
            <button
              type="submit"
              disabled={!input.trim() || typing}
              aria-label="Send message"
              className="btn-holo-primary flex h-9 w-9 items-center justify-center rounded-full disabled:opacity-40"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </section>
      )}

      {/* Minimalist Glass Pill Launcher */}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label={open ? "Close Nuvepro AI Chatbot" : "Open Nuvepro AI Chatbot"}
        className="btn-ai-pill flex items-center gap-2.5 rounded-full px-5 py-3 text-sm font-medium text-heading"
      >
        {open ? (
          <>
            <X className="h-4 w-4 text-muted-foreground" />
            <span className="font-display tracking-[-0.01em]">Close Chat</span>
          </>
        ) : (
          <>
            <span className="h-1.5 w-1.5 rounded-full bg-brand text-primary-foreground" aria-hidden="true" />
            <span className="font-display tracking-[-0.01em]">Ask Nuvepro AI</span>
          </>
        )}
      </button>
    </div>
  );
}
