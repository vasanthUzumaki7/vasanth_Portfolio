import { useEffect, useState } from "react";
import { AudioLines, MessageCircle, Mic, Pause, Play, Send, Square, X } from "lucide-react";
import { experience, profile, projects, skills } from "../data/portfolio";
import { setState, useStore } from "../state";

const intro = `Hey! Welcome to my room. I'm ${profile.shortName}, a Frontend Developer from Namakkal, Tamil Nadu. I started my career as a CNC programmer, then switched to code, and for the last ${profile.yearsExperience} plus years I've been building responsive, user focused web apps with React and JavaScript. Scroll around to explore my skills, my journey and my projects. And if you like anime, try typing arise.`;

const starters = ["Who are you?", "What's your tech stack?", "Show me your projects", "Are you available for work?"];

function answerFor(question: string) {
  const q = question.toLowerCase();
  if (/project|work|built|portfolio/.test(q))
    return `I've built ${projects.length} featured projects: ${projects.map((p) => p.title).join(", ")}. Click any frame on the right wall to see details.`;
  if (/tech|skill|stack|know|language/.test(q))
    return `My strongest skills are ${skills.slice(0, 5).map((s) => s.name).join(", ")}, plus Node.js, MongoDB, REST APIs, Figma, WordPress and Shopify.`;
  if (/experience|job|company|career|cnc|journey/.test(q))
    return `Currently: ${experience[0].role} at ${experience[0].company}. Before that I interned at ${experience[1].company}, trained in MERN at ${experience[2].company}, and started out as a CNC Programmer at ${experience[3].company}.`;
  if (/available|hire|freelance|open/.test(q))
    return "Yes — I'm open to frontend and React opportunities. Use the contact form or email me directly.";
  if (/contact|email|phone|reach/.test(q))
    return `Email me at ${profile.email} or call ${profile.phone}. The contact form is at the bottom of the page.`;
  if (/educat|study|college|degree/.test(q))
    return "I have a Bachelor of Mechanical Engineering from Paavai Engineering College (2016 – 2020).";
  if (/arise|anime|shadow|solo/.test(q))
    return "You found it. Type “arise” anywhere on the page, or click the little figurine on my shelf. ⚔";
  if (/who|about|yourself|name/.test(q))
    return `I'm ${profile.name} — a Frontend Developer who builds modern, responsive, user-focused web apps with React and JavaScript.`;
  return "I can answer questions about my skills, projects, experience, education and availability. Try one of the suggestions!";
}

export default function AskMe() {
  const speaking = useStore((s) => s.speaking);
  const [paused, setPaused] = useState(false);
  const [open, setOpen] = useState(false);
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState<{ from: "you" | "me"; text: string }[]>([]);
  const canSpeak = typeof window !== "undefined" && "speechSynthesis" in window;

  useEffect(() => () => window.speechSynthesis?.cancel(), []);

  const speak = (text: string) => {
    if (!canSpeak) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "en-IN";
    u.rate = 0.98;
    u.onstart = () => { setState({ speaking: true }); setPaused(false); };
    u.onend = u.onerror = () => { setState({ speaking: false }); setPaused(false); };
    window.speechSynthesis.speak(u);
  };

  const ask = (text = question) => {
    const clean = text.trim();
    if (!clean) return;
    const answer = answerFor(clean);
    setMessages((m) => [...m, { from: "you", text: clean }, { from: "me", text: answer }]);
    setQuestion("");
    speak(answer);
  };

  const listen = () => {
    const w = window as Window & { SpeechRecognition?: new () => Recognition; webkitSpeechRecognition?: new () => Recognition };
    const SR = w.SpeechRecognition ?? w.webkitSpeechRecognition;
    if (!SR) return;
    const r = new SR();
    r.lang = "en-IN";
    r.onresult = (e) => ask(e.results[0][0].transcript);
    r.start();
  };

  const togglePause = () => {
    if (paused) { window.speechSynthesis.resume(); setPaused(false); }
    else { window.speechSynthesis.pause(); setPaused(true); }
  };
  const stop = () => { window.speechSynthesis.cancel(); setState({ speaking: false }); setPaused(false); };

  return (
    <div className="askme">
      {open && (
        <aside className="chat" aria-label="Ask Vasanth">
          <header>
            <div>
              <strong>Ask {profile.shortName}</strong>
              <span>Answers from my portfolio</span>
            </div>
            <button onClick={() => setOpen(false)} aria-label="Close chat"><X size={18} /></button>
          </header>
          <div className="chat-log" aria-live="polite">
            {messages.length === 0 ? (
              <p className="msg me">Hi! Ask me about my skills, projects, experience or availability.</p>
            ) : (
              messages.map((m, i) => <p key={i} className={`msg ${m.from}`}>{m.text}</p>)
            )}
          </div>
          {messages.length === 0 && (
            <div className="chat-suggest">
              {starters.map((s) => <button key={s} onClick={() => ask(s)}>{s}</button>)}
            </div>
          )}
          <form onSubmit={(e) => { e.preventDefault(); ask(); }}>
            <input value={question} onChange={(e) => setQuestion(e.target.value)} placeholder="Ask a question…" aria-label="Your question" />
            <button type="button" onClick={listen} aria-label="Ask by voice"><Mic size={18} /></button>
            <button aria-label="Send"><Send size={17} /></button>
          </form>
        </aside>
      )}
      <div className="askme-bar">
        {speaking ? (
          <div className="voice">
            <AudioLines size={17} className="wave" />
            <button onClick={togglePause} aria-label={paused ? "Resume" : "Pause"}>{paused ? <Play size={15} /> : <Pause size={15} />}</button>
            <button onClick={stop} aria-label="Stop"><Square size={14} /></button>
          </div>
        ) : (
          canSpeak && (
            <button className="talk" onClick={() => speak(intro)}>
              <Play size={15} fill="currentColor" /> Talk to me
            </button>
          )
        )}
        <button className="ask" onClick={() => setOpen(!open)} aria-expanded={open}>
          {open ? <X size={18} /> : <MessageCircle size={18} />} Ask me
        </button>
      </div>
    </div>
  );
}

interface Recognition {
  lang: string;
  onresult: (e: { results: { [i: number]: { [j: number]: { transcript: string } } } }) => void;
  start: () => void;
}
