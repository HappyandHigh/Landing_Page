import { useEffect, useRef, useState, useSyncExternalStore, type FormEvent, type RefObject } from "react";
import { ArrowLeft, ArrowUpRight, Github, Instagram, Linkedin, Mail, Moon, Sun } from "lucide-react";
import avatar from "@/assets/avatar.jpg";
import { books, links, notes, profile, projects, sections, type SectionId } from "@/data/profile";
import { getServerTheme, getTheme, setTheme, subscribeTheme } from "@/lib/theme";

const socials = [
  { label: "Instagram", href: "https://www.instagram.com", icon: Instagram },
  { label: "X", href: "https://x.com", icon: XIcon },
  { label: "LinkedIn", href: "https://www.linkedin.com", icon: Linkedin },
  { label: "GitHub", href: "https://github.com", icon: Github },
];

export function BioPage() {
  const [active, setActive] = useState<SectionId | null>(null);
  const introPlayed = useRef(false);
  const backRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!active) return;
    backRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActive(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active]);

  const animateHome = !introPlayed.current;
  useEffect(() => {
    introPlayed.current = true;
  }, []);

  return (
    <>
      <div className="watermark-frame" aria-hidden="true">
        <span className="watermark">AC</span>
      </div>
      <main className="stage">
        <div className="column">
          {active ? (
            <Detail section={active} backRef={backRef} onBack={() => setActive(null)} />
          ) : (
            <Home animate={animateHome} onOpen={setActive} />
          )}
        </div>
      </main>
    </>
  );
}

function Home({
  animate,
  onOpen,
}: {
  animate: boolean;
  onOpen: (id: SectionId) => void;
}) {
  return (
    <div className={animate ? "rise" : undefined}>
      <div className="flex items-center justify-between gap-3">
        <p className="avail">{profile.availability}</p>
        <ThemeToggle />
      </div>

      <header className="mt-6 flex flex-col items-center text-center">
        <div className="avatar-wrap">
          <img
            src={avatar}
            alt="Illustrated portrait of Andy Casas"
            width={512}
            height={512}
            className="avatar"
          />
          <span className="status" aria-hidden="true" />
        </div>
        <h1 className="name mt-5">{profile.name}</h1>
        <p className="mt-2 text-sm text-muted">{profile.location}</p>
        <p className="bio mt-3 max-w-xs">{profile.bio}</p>
        <p className="now mt-3 max-w-xs">
          <strong>Now </strong>
          {profile.now}
        </p>
      </header>

      <nav className="mt-6 flex items-center justify-center gap-2" aria-label="Social">
        {socials.map((item) => (
          <a
            key={item.label}
            className="icon-btn"
            href={item.href}
            target="_blank"
            rel="noreferrer"
            aria-label={item.label}
          >
            <item.icon className="size-5" strokeWidth={1.75} aria-hidden="true" />
          </a>
        ))}
        <button type="button" className="icon-btn" aria-label="Email" onClick={() => onOpen("letter")}>
          <Mail className="size-5" strokeWidth={1.75} aria-hidden="true" />
        </button>
      </nav>

      <ul className="mt-6 flex flex-col gap-3">
        {links.map((link) => (
          <li key={link.id}>
            <button
              type="button"
              className={link.featured ? "link link-featured" : "link"}
              onClick={() => onOpen(link.id)}
            >
              <span className="idx">{link.index}</span>
              <span className="copy">
                <span className="title">{link.title}</span>
                <span className="hint">{link.hint}</span>
              </span>
              <ArrowUpRight className="arrow" strokeWidth={1.75} aria-hidden="true" />
            </button>
          </li>
        ))}
      </ul>

      <p className="foot mt-8 text-center">San Francisco · personal landing</p>
    </div>
  );
}

function Detail({
  section,
  onBack,
  backRef,
}: {
  section: SectionId;
  onBack: () => void;
  backRef: RefObject<HTMLButtonElement | null>;
}) {
  const copy = sections[section];

  return (
    <div className="detail-rise">
      <div className="flex items-center justify-between gap-3">
        <button ref={backRef} type="button" className="back-btn" onClick={onBack}>
          <ArrowLeft className="size-4" strokeWidth={1.75} aria-hidden="true" />
          All links
        </button>
        <ThemeToggle />
      </div>
      <h1 className="section-title mt-6">{copy.title}</h1>
      <p className="lede mt-3">{copy.lede}</p>
      <div className="mt-6">
        {section === "visit" ? <VisitForm /> : null}
        {section === "work" ? <WorkList /> : null}
        {section === "notes" ? <NotesList /> : null}
        {section === "reading" ? <ReadingList /> : null}
        {section === "letter" ? <LetterForm /> : null}
      </div>
    </div>
  );
}

function WorkList() {
  return (
    <div className="stack">
      {projects.map((project) => (
        <article key={project.title} className="card">
          <div className="flex items-baseline justify-between gap-3">
            <h2>{project.title}</h2>
            <span className="year">{project.year}</span>
          </div>
          <p className="mt-2">{project.blurb}</p>
        </article>
      ))}
    </div>
  );
}

function NotesList() {
  return (
    <div className="stack">
      {notes.map((note) => (
        <article key={note.title} className="card">
          <p className="kicker">{note.kicker}</p>
          <h2 className="mt-1">{note.title}</h2>
          <p className="mt-2">{note.blurb}</p>
        </article>
      ))}
    </div>
  );
}

function ReadingList() {
  return (
    <ul className="reading">
      {books.map((book) => (
        <li key={book.title}>
          <h2>{book.title}</h2>
          <p className="mt-1">{book.author}</p>
          <p className="mt-1">{book.note}</p>
        </li>
      ))}
    </ul>
  );
}

function VisitForm() {
  const [name, setName] = useState("");
  const [note, setNote] = useState("");
  const [error, setError] = useState("");
  const [saved, setSaved] = useState("");

  useEffect(() => {
    try {
      const raw = localStorage.getItem("casas-visit");
      if (!raw) return;
      const parsed = JSON.parse(raw) as { name?: string };
      if (parsed.name) setSaved(parsed.name);
    } catch {
      /* ignore broken storage */
    }
  }, []);

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    const trimmed = name.trim();
    if (trimmed.length < 2) {
      setError("Add a name so I know who the morning is for.");
      return;
    }
    const payload = { name: trimmed, note: note.trim() };
    try {
      localStorage.setItem("casas-visit", JSON.stringify(payload));
    } catch {
      /* still confirm in the session */
    }
    setError("");
    setSaved(trimmed);
  }

  if (saved) {
    return (
      <div className="card" role="status">
        <h2>Noted, {saved}.</h2>
        <p className="mt-2">Tuesday morning is penciled in on this device. I’ll reply from the studio.</p>
      </div>
    );
  }

  return (
    <form className="stack" onSubmit={onSubmit}>
      <div className="chip-row">
        <span className="chip">Tue · 9–11am PT</span>
        <span className="chip">Thu · 9–11am PT</span>
      </div>
      <label className="field">
        <span>Name</span>
        <input
          className="input"
          name="name"
          autoComplete="name"
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="Your name"
        />
      </label>
      <label className="field">
        <span>What are you making?</span>
        <textarea
          className="input"
          name="note"
          value={note}
          onChange={(event) => setNote(event.target.value)}
          placeholder="A sentence is enough"
        />
      </label>
      {error ? (
        <p className="form-error" role="alert">
          {error}
        </p>
      ) : null}
      <button type="submit" className="submit">
        Request a morning
      </button>
    </form>
  );
}

function LetterForm() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [saved, setSaved] = useState("");

  useEffect(() => {
    try {
      const existing = localStorage.getItem("casas-letter");
      if (existing) setSaved(existing);
    } catch {
      /* ignore */
    }
  }, []);

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    const trimmed = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setError("That email looks incomplete.");
      return;
    }
    try {
      localStorage.setItem("casas-letter", trimmed);
    } catch {
      /* still confirm in the session */
    }
    setError("");
    setSaved(trimmed);
  }

  if (saved) {
    return (
      <div className="card" role="status">
        <h2>You’re on the list.</h2>
        <p className="mt-2">The next letter goes out on a Sunday, to {saved}.</p>
      </div>
    );
  }

  return (
    <form className="stack" onSubmit={onSubmit}>
      <label className="field">
        <span>Email</span>
        <input
          className="input"
          type="email"
          name="email"
          autoComplete="email"
          inputMode="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="you@domain.com"
        />
      </label>
      {error ? (
        <p className="form-error" role="alert">
          {error}
        </p>
      ) : null}
      <button type="submit" className="submit">
        Send me the letter
      </button>
    </form>
  );
}

function ThemeToggle() {
  const theme = useSyncExternalStore(subscribeTheme, getTheme, getServerTheme);
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      className="theme-btn"
      aria-pressed={isDark}
      aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
      onClick={() => setTheme(isDark ? "light" : "dark")}
    >
      <span className="theme-icon">
        <span className={isDark ? "float on" : "float off"}>
          <Sun className="size-5" strokeWidth={1.75} aria-hidden="true" />
        </span>
        <span className={isDark ? "off" : "on"}>
          <Moon className="size-5" strokeWidth={1.75} aria-hidden="true" />
        </span>
      </span>
    </button>
  );
}

function XIcon({ className }: { className?: string; strokeWidth?: number }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="currentColor">
      <path d="M14.23 10.16 22.98 1h-2.07l-7.59 7.95L7.15 1H1l9.18 12.34L1 23h2.07l8.03-8.4L16.85 23H23L14.23 10.16Zm-2.84 2.97-.93-1.2-7.4-9.72h3.18l5.97 7.72.93 1.2 7.77 10.2h-3.18l-6.34-8.2Z" />
    </svg>
  );
}
