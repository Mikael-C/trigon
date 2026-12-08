import { useEffect, useRef, useState, type FormEvent } from 'react';
import { COMPANY, FAQS, LINKS } from '../data/content';
import { Chat, Close, Send } from './Icons';

type Msg = { id: number; from: 'bot' | 'user'; text: string };

/**
 * TRIGON support assistant.
 * Answers come from a local knowledge base so it works with no backend.
 * To connect a live AI model later, replace `getReply` with an API call
 * (e.g. a POST to your own server endpoint) — the UI stays the same.
 */
const KB: { keys: string[]; answer: string }[] = [
  { keys: ['what is', 'about', 'trigon', 'explain', 'how does', 'how it works', 'model'], answer: FAQS[0].a },
  { keys: ['direct bonus', 'bonus rate', 'bonus', 'duration', 'plan', 'plans'], answer: FAQS[1].a },
  { keys: ['team', 'network', 'volume', 'matching', 'recruit', 'refer'], answer: `Team volume and matching bonuses are connected to team development, accumulated volume and leadership performance.\n\n${FAQS[2].a}` },
  { keys: ['level', 'rank', 'leader', 'leadership', 'promotion'], answer: 'Leadership Growth lets you progress through defined levels as you develop your business and network. Your level updates automatically as criteria are met, unlocking new performance rewards. Exact criteria are in the official compensation plan.' },
  { keys: ['portfolio', 'recurring', 'grow', 'long term', 'long-term'], answer: 'Recurring Portfolio Opportunities let you build a gold-focused portfolio over time while participating in a structured system designed for long-term engagement. You can track growth from your member dashboard.' },
  { keys: ['country', 'countries', 'global', 'international', 'eligible', 'where'], answer: FAQS[3].a },
  { keys: ['login', 'log in', 'sign in', 'back office', 'dashboard', 'account', 'register', 'sign up', 'join'], answer: `Members can sign in to the Back Office at ${LINKS.backOffice}. New to TRIGON? Talk to your sponsor or reach out to our team via WhatsApp or Telegram in the Socials section below and we'll guide you through joining.` },
  { keys: ['gold', 'physical', 'source', 'extraction', 'refin', 'traceab'], answer: 'Physical Gold in the ecosystem originates from responsible extraction by independent producers, is refined within established production networks for purity and traceability, and moves through a secure international custody and logistics corridor.' },
  { keys: ['company', 'who', 'dubai', 'office', 'address', 'legal', 'registered'], answer: `${FAQS[5].a}\n\nOffice: ${COMPANY.address}.` },
  { keys: ['contact', 'email', 'talk', 'human', 'support', 'help'], answer: `You can email us at ${LINKS.email}, or connect directly with our support desks on WhatsApp or Telegram in the Socials section below.` },
  { keys: ['safe', 'risk', 'guarantee', 'profit', 'return', 'returns'], answer: 'Gold prices move and reward opportunities depend on eligibility and performance, so nothing is guaranteed. Please review the official plan terms carefully and consider independent financial advice before you commit.' },
];

const GREETING = "Hello, I'm the TRIGON assistant. Ask me about gold plans, bonuses, building a team, leadership levels or how to get started.";
const FALLBACK = `I'm not sure about that one yet. Try asking about plans, bonuses, team building or leadership — or email ${LINKS.email} and our team will help.`;
const SUGGESTIONS = ['What is TRIGON?', 'How do direct bonuses work?', 'Do I need a team?', 'How do I log in?'];

function getReply(input: string): string {
  const q = input.toLowerCase();
  if (/^(hi|hello|hey|good (morning|afternoon|evening))\b/.test(q)) return 'Hello! How can I help you with TRIGON today?';
  if (/thank/.test(q)) return "You're welcome. Your wealth journey deserves a design — anything else I can help with?";
  let best: { score: number; answer: string } = { score: 0, answer: FALLBACK };
  for (const item of KB) {
    const score = item.keys.reduce((s, k) => (q.includes(k) ? s + k.length : s), 0);
    if (score > best.score) best = { score, answer: item.answer };
  }
  return best.answer;
}

export function Assistant() {
  const [open, setOpen] = useState(false);
  const [seen, setSeen] = useState(false);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([{ id: 0, from: 'bot', text: GREETING }]);
  const bodyRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const idRef = useRef(1);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => {
    bodyRef.current?.scrollTo({ top: bodyRef.current.scrollHeight, behavior: 'smooth' });
  }, [msgs, typing]);

  useEffect(() => {
    if (open) {
      setSeen(true);
      inputRef.current?.focus();
    }
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const ask = (text: string) => {
    const t = text.trim();
    if (!t || typing) return;
    setMsgs((m) => [...m, { id: idRef.current++, from: 'user', text: t }]);
    setInput('');
    setTyping(true);
    timer.current = window.setTimeout(() => {
      setMsgs((m) => [...m, { id: idRef.current++, from: 'bot', text: getReply(t) }]);
      setTyping(false);
    }, 650 + Math.min(900, t.length * 12));
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    ask(input);
  };

  return (
    <>
      {open && (
        <div className="assistant" role="dialog" aria-label="TRIGON assistant">
          <div className="assistant-head">
            <img src="/assets/icon-mark.png" alt="" />
            <div>
              <strong>TRIGON Assistant</strong>
              <small>Online · 24/7</small>
            </div>
            <button aria-label="Close assistant" onClick={() => setOpen(false)}>
              <Close width={18} height={18} />
            </button>
          </div>
          <div className="assistant-body" ref={bodyRef} aria-live="polite">
            {msgs.map((m) => (
              <div key={m.id} className={`msg ${m.from}`}>
                {m.text}
              </div>
            ))}
            {typing && (
              <div className="msg bot" aria-label="Assistant is typing">
                <span className="typing">
                  <i />
                  <i />
                  <i />
                </span>
              </div>
            )}
          </div>
          {msgs.length < 3 && (
            <div className="chips">
              {SUGGESTIONS.map((s) => (
                <button key={s} onClick={() => ask(s)}>
                  {s}
                </button>
              ))}
            </div>
          )}
          <form className="assistant-input" onSubmit={onSubmit}>
            <input
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about TRIGON…"
              aria-label="Your question"
              maxLength={400}
            />
            <button type="submit" aria-label="Send" disabled={!input.trim() || typing}>
              <Send />
            </button>
          </form>
        </div>
      )}
      <button
        className="assistant-fab"
        aria-label={open ? 'Close TRIGON assistant' : 'Open TRIGON assistant'}
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
      >
        {open ? <Close /> : <Chat />}
        {!seen && <span className="ping" />}
      </button>
    </>
  );
}
