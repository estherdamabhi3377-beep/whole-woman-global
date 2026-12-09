import React, { useMemo, useState } from "react";
import { lessonEnrichment } from "./lessonEnrichment";

const lessons = [
  "You Are More Than What You Do",
  "Know What Matters to You",
  "Boundaries Are a Form of Wisdom",
  "Name What You Feel",
  "Rest Is Not Laziness",
  "When Life Feels Heavy",
  "Words Build or Break Relationships",
  "Love Needs Grace and Responsibility",
  "Purpose Can Grow With You",
  "Money Is a Tool, Not Your Identity",
  "Your Health Deserves a Place on the Calendar",
  "Your Next Right Step"
].map((title, index) => ({
  id: index + 1,
  title
}));

const readProgress = (): number[] => {
  try {
    const value = localStorage.getItem("wwg-learning-completed");
    const parsed: unknown = value ? JSON.parse(value) : [];
    return Array.isArray(parsed) ? [...new Set(parsed.filter((id): id is number => Number.isInteger(id) && id >= 1 && id <= 12))].sort((a, b) => a - b) : [];
  } catch {
    return [];
  }
};

type LessonReflections = Record<string, string>;
const readReflections = (): LessonReflections => {
  try {
    const value = localStorage.getItem("wwg-learning-reflections");
    const parsed: unknown = value ? JSON.parse(value) : {};
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return {};
    return Object.fromEntries(
      Object.entries(parsed).filter((entry): entry is [string, string] =>
        /^([1-9]|1[0-2])-[0-2]$/.test(entry[0]) && typeof entry[1] === "string"
      ).map(([key, value]) => [key, value.slice(0, 5000)])
    );
  } catch {
    return {};
  }
};

export default function Learn() {
  const [selectedId, setSelectedId] = useState(1);
  const [search, setSearch] = useState("");
  const [completed, setCompleted] = useState<number[]>(readProgress);
  const [reflections, setReflections] = useState<LessonReflections>(readReflections);
  const [storageWarning, setStorageWarning] = useState(false);
  const selected = lessons.find((lesson) => lesson.id === selectedId) ?? lessons[0];
  const content = lessonEnrichment[selected.id];
  const filtered = useMemo(
    () => lessons.filter((lesson) => lesson.title.toLowerCase().includes(search.trim().toLowerCase())),
    [search]
  );

  const markComplete = () => {
    const next = completed.includes(selected.id)
      ? completed.filter((id) => id !== selected.id)
      : [...completed, selected.id].sort((a, b) => a - b);
    try {
      localStorage.setItem("wwg-learning-completed", JSON.stringify(next));
      setCompleted(next);
      setStorageWarning(false);
    } catch {
      setStorageWarning(true);
    }
  };

  const openRelated = (title: string) => {
    const match = lessons.find((lesson) => lesson.title === title);
    if (match) {
      setSelectedId(match.id);
      setSearch("");
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <section className="wow-section wwg-learn" aria-labelledby="wwg-learn-title">
      <span className="wow-kicker">WHOLE WOMAN GLOBAL · FOUNDATIONAL LEARNING</span>
      <h1 id="wwg-learn-title">Learn, reflect and grow.</h1>
      <p>Explore the twelve foundational lessons. Each lesson includes the original expanded teaching, questions for reflection and a practical invitation. Move at your own pace.</p>
      <div className="wwg-learning-progress" aria-live="polite">
        <div><strong>{completed.length} of 12 lessons completed</strong><span>{Math.round((completed.length / 12) * 100)}% of your learning journey</span></div>
        <div className="wwg-progress-track" role="progressbar" aria-label="Learning progress" aria-valuemin={0} aria-valuemax={12} aria-valuenow={completed.length}><span style={{ width: `${(completed.length / 12) * 100}%` }} /></div>
      </div>
      <label className="wow-search wwg-learn-search">⌕ <input aria-label="Search lessons" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search the 12 lessons…" /></label>
      <div className="wwg-learn-layout">
        <aside className="wwg-lesson-list" aria-label="Foundational lessons">
          {filtered.map((lesson) => (
            <button type="button" key={lesson.id} className={selected.id === lesson.id ? "selected" : ""} onClick={() => setSelectedId(lesson.id)} aria-current={selected.id === lesson.id ? "page" : undefined}>
              <span className="wwg-lesson-number">{String(lesson.id).padStart(2, "0")}</span>
              <span>{lesson.title}</span>
              {completed.includes(lesson.id) && <span className="wwg-complete-mark" aria-label="Completed">✓</span>}
            </button>
          ))}
          {filtered.length === 0 && <p className="wwg-empty">No lesson matches that search. Try another word.</p>}
        </aside>
        <article className="wow-card wwg-lesson-content">
          <span className="wow-kicker">LESSON {String(selected.id).padStart(2, "0")} · FOUNDATIONAL SERIES</span>
          <h2>{selected.title}</h2>
          {content.teaching.map((section, index) => (
            <section className="wwg-teaching-section" key={section.heading}>
              <h3>{index + 1}. {section.heading}</h3>
              <p>{section.body}</p>
            </section>
          ))}
          <div className="wwg-reflection">
            <h3>Pause and reflect</h3>
            <p>Take your time with these questions. You may answer one, several or none. There is no pressure to share your reflections.</p>
            <ol>{content.reflectionQuestions.map((question, index) => {
              const key = `${selected.id}-${index}`;
              return <li key={key}>
                <label className="wwg-learning-reflection-label" htmlFor={`wwg-learning-reflection-${key}`}>{question}</label>
                <textarea
                  id={`wwg-learning-reflection-${key}`}
                  value={reflections[key] ?? ""}
                  onChange={(event) => {
                    const next = { ...reflections, [key]: event.target.value.slice(0, 5000) };
                    setReflections(next);
                    try {
                      localStorage.setItem("wwg-learning-reflections", JSON.stringify(next));
                      setStorageWarning(false);
                    } catch {
                      setStorageWarning(true);
                    }
                  }}
                  rows={3}
                  maxLength={5000}
                  placeholder="Write what feels useful to you…"
                />
              </li>;
            })}</ol>
            <p className="wwg-reflection-privacy">Your reflections are saved only in this browser on this device. They are not sent to an account or server. Avoid recording sensitive details on a shared or monitored device. You can use the Journal's data-export control to download app-owned saved data.</p>
          </div>
          <div className="wwg-practice">
            <h3>Your practical next step</h3>
            <p>Choose one question above. Write an honest response in your journal, then identify one realistic action you can take. If the topic touches on safety, health, finances or a difficult relationship, seek appropriate qualified support where needed.</p>
          </div>
          <button type="button" className="wow-primary" onClick={markComplete}>{completed.includes(selected.id) ? "Mark lesson as not completed" : "Mark lesson as completed"}</button>
          <div className="wwg-related"><h3>Continue exploring</h3><div>{content.related.map((title) => <button type="button" key={title} onClick={() => openRelated(title)} disabled={!lessons.some((lesson) => lesson.title === title)}>{title} →</button>)}</div></div>
        </article>
      </div>
      {storageWarning && <p className="wow-info" role="alert">This browser could not save your latest reflection or learning progress. Your current entry remains visible while this page is open. Check your browser storage settings before leaving this page.</p>}
      <div className="wow-info">Your lesson-completion record and reflections are stored in this browser on this device. They are not encrypted, linked to a personal account or synchronised across devices. Avoid recording sensitive details on shared or monitored devices.</div>
      <p className="wwg-signoff">You are strong. You are beautiful. You are a Woman.</p>
    </section>
  );
}
