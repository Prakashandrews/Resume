"use client";

import { type FormEvent, type ReactNode, useEffect, useId, useRef, useState } from "react";

/** The profile agent API (profile-agent-service). Override per environment with NEXT_PUBLIC_PROFILE_AGENT_URL. */
const API_URL =
  process.env.NEXT_PUBLIC_PROFILE_AGENT_URL ??
  "https://rh4s23g6gi.execute-api.ap-southeast-2.amazonaws.com";
const MAX_LENGTH = 1000;

const DOCK_TITLE = "Want to ask Prakash more about his profile?";

/** Shown as the assistant's first message; it is not sent to the API. */
const GREETING =
  "Hi! I'm an AI assistant for Prakash's profile.\n" +
  "Prakash M S is a **Technical Lead in Singapore** with 15+ years of experience delivering banking, agritech and AI platforms for organisations such as Yara, OCBC, UOB and Deutsche Bank. " +
  "At Yara Asia he leads platforms used by 50,000+ farmers, running on AWS with 99.9% uptime.\n" +
  "Ask me about his experience, skills, projects or how to get in touch.";

const SUGGESTIONS = [
  "What is Prakash's current role?",
  "What has he built with AWS?",
  "Which POCs has he built?",
  "How can I contact him?",
];

type Message = { role: "user" | "assistant"; text: string; citations?: string[]; error?: boolean };

type ChatResponse = { reply: string; citations: string[] };
type Problem = { detail?: string };

type Props = {
  /** "panel" sits in the page; "dock" is a collapsible window fixed to the bottom corner. */
  variant?: "panel" | "dock";
};

export default function ProfileChat({ variant = "panel" }: Props) {
  const dock = variant === "dock";
  // Created on the first question (not during render), and replaced by "New chat".
  const sessionId = useRef<string | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [open, setOpen] = useState(!dock);
  const logRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const ids = useId();

  // Follow the conversation; before the first question, keep the greeting in view from its start.
  useEffect(() => {
    if (messages.length === 0) return;
    logRef.current?.scrollTo({ top: logRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, busy, open]);

  useEffect(() => {
    if (dock && open) inputRef.current?.focus();
  }, [dock, open]);

  async function ask(question: string) {
    const text = question.trim();
    if (!text || busy) return;
    setInput("");
    setMessages((m) => [...m, { role: "user", text }]);
    setBusy(true);
    sessionId.current ??= crypto.randomUUID();
    try {
      const res = await fetch(`${API_URL}/v1/agent/chat`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ sessionId: sessionId.current, message: text }),
      });
      if (!res.ok) {
        const problem = (await res.json().catch(() => ({}))) as Problem;
        throw new Error(
          res.status === 429
            ? "Too many questions in a short time. Please wait a minute and try again."
            : (problem.detail ?? "The assistant is unavailable right now. Please try again later."),
        );
      }
      const data = (await res.json()) as ChatResponse;
      setMessages((m) => [...m, { role: "assistant", text: data.reply, citations: data.citations }]);
    } catch (error) {
      const text =
        error instanceof TypeError
          ? "Could not reach the assistant. Check your connection and try again."
          : (error as Error).message;
      setMessages((m) => [...m, { role: "assistant", text, error: true }]);
    } finally {
      setBusy(false);
    }
  }

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    void ask(input);
  }

  function reset() {
    sessionId.current = null;
    setMessages([]);
    setInput("");
  }

  const resetButton = messages.length > 0 && (
    <button type="button" className="chat-reset" onClick={reset} disabled={busy}>
      New chat
    </button>
  );

  const body = (
    <>
      <div className="chat-log" ref={logRef} aria-live="polite">
        <div className="msg msg-assistant">
          <div className="bubble">{renderReply(GREETING)}</div>
        </div>
        {messages.length === 0 && (
          <div className="chat-suggest" aria-label="Suggested questions">
            {SUGGESTIONS.map((s) => (
              <button key={s} type="button" onClick={() => void ask(s)}>{s}</button>
            ))}
          </div>
        )}
        {messages.map((m, i) => (
          <div key={i} className={`msg msg-${m.role}${m.error ? " msg-error" : ""}`}>
            <div className="bubble">{m.role === "assistant" ? renderReply(m.text) : m.text}</div>
            {m.citations && m.citations.length > 0 && (
              <div className="msg-sources">
                Sources: {m.citations.map((c) => <span key={c}>{sourceLabel(c)}</span>)}
              </div>
            )}
          </div>
        ))}
        {busy && (
          <div className="msg msg-assistant">
            <div className="bubble typing" aria-label="Assistant is typing"><span /><span /><span /></div>
          </div>
        )}
      </div>

      <form className="chat-form" onSubmit={onSubmit}>
        <label htmlFor={`${ids}-input`} className="sr-only">Your question</label>
        <input
          id={`${ids}-input`}
          ref={inputRef}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          maxLength={MAX_LENGTH}
          placeholder="Ask about his experience, skills or projects…"
          autoComplete="off"
          disabled={busy}
        />
        <button type="submit" disabled={busy || !input.trim()}>Send</button>
      </form>
      <p className="chat-note">AI answers can be wrong. Don&apos;t share personal information.</p>
    </>
  );

  if (dock) {
    return (
      <section
        className={`chat chat-dock${open ? " is-open" : ""}`}
        aria-label="Chat about Prakash's profile"
        onKeyDown={(e) => {
          if (e.key === "Escape" && open) setOpen(false);
        }}
      >
        <div className="chat-dock-bar">
          <button
            type="button"
            className="chat-dock-toggle"
            aria-expanded={open}
            aria-controls={`${ids}-body`}
            onClick={() => setOpen((o) => !o)}
          >
            <span className="ico"><svg aria-hidden="true"><use href="#i-spark" /></svg></span>
            <span className="chat-dock-title">{DOCK_TITLE}</span>
            <svg className="chat-dock-chevron" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span className="sr-only">{open ? "Minimise chat" : "Open chat"}</span>
          </button>
          {open && resetButton}
        </div>
        <div id={`${ids}-body`} className="chat-dock-body" hidden={!open}>
          {body}
        </div>
      </section>
    );
  }

  return (
    <section className="chat" aria-label="Ask about Prakash">
      <header className="chat-head">
        <div className="ico"><svg aria-hidden="true"><use href="#i-spark" /></svg></div>
        <div>
          <h2>Ask about Prakash</h2>
          <p>Answers come from his profile, via Amazon Bedrock.</p>
        </div>
        {resetButton}
      </header>
      {body}
    </section>
  );
}

/** "02-experience-yara" → "Experience yara" */
function sourceLabel(id: string) {
  const words = id.replace(/^\d+-/, "").replace(/-/g, " ");
  return words.charAt(0).toUpperCase() + words.slice(1);
}

/** Minimal, safe rendering of the model's Markdown: paragraphs, "- " lists, **bold** and links. */
function renderReply(text: string): ReactNode {
  const blocks: ReactNode[] = [];
  let list: string[] = [];
  const flush = () => {
    if (list.length) blocks.push(<ul key={blocks.length}>{list.map((li, i) => <li key={i}>{inline(li)}</li>)}</ul>);
    list = [];
  };
  for (const line of text.split("\n")) {
    const item = /^\s*[-*•]\s+(.*)$/.exec(line);
    if (item) {
      list.push(item[1]!);
      continue;
    }
    flush();
    if (line.trim()) blocks.push(<p key={blocks.length}>{inline(line)}</p>);
  }
  flush();
  return blocks;
}

const TOKEN = /\*\*([^*]+)\*\*|\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)|(https?:\/\/[^\s)]+)|([\w.+-]+@[\w-]+\.[\w.-]+)/g;

function inline(text: string): ReactNode[] {
  const out: ReactNode[] = [];
  let last = 0;
  for (const m of text.matchAll(TOKEN)) {
    if (m.index > last) out.push(text.slice(last, m.index));
    const key = out.length;
    if (m[1]) out.push(<strong key={key}>{m[1]}</strong>);
    else if (m[2]) out.push(<a key={key} href={m[3]} target="_blank" rel="noopener noreferrer">{m[2]}</a>);
    else if (m[4]) {
      const url = m[4].replace(/[.,;:]$/, "");
      out.push(<a key={key} href={url} target="_blank" rel="noopener noreferrer">{url.replace(/^https?:\/\//, "")}</a>);
      if (url.length < m[4].length) out.push(m[4].slice(url.length));
    } else if (m[5]) {
      const email = m[5].replace(/\.+$/, "");
      out.push(<a key={key} href={`mailto:${email}`}>{email}</a>);
      if (email.length < m[5].length) out.push(m[5].slice(email.length));
    }
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}
