import React, { useMemo, useState } from "react";

const modules = [
  { title: "Know yourself before choosing partnership", summary: "Clarify values, needs, boundaries and the kind of connection you want. A fulfilling life does not depend on being partnered.", sections: [
    ["Values, needs and preferences", "Values are principles that guide how you want to live. Needs are conditions that help you participate with dignity, such as respect, emotional safety, privacy and shared responsibility. Preferences matter too, but they are not always non-negotiable. Separate essentials from flexible preferences."],
    ["Compatibility is practical", "Discuss children, money, work, faith, location, caregiving, health, household labour, intimacy and long-term plans. Differences do not automatically make a partnership impossible. What matters is whether both people can discuss them honestly and reach arrangements that respect each person's agency."],
    ["Notice patterns, not labels", "Attachment language can prompt reflection about closeness and conflict, but it is not a diagnosis or fixed identity. Look at observable behaviour: consistency, accountability, respect, emotional availability and willingness to repair harm."]
  ], prompts:["What values do I want my relationships to reflect?","Which needs are essential for me to feel respected?","What parts of my life and support network do I want to maintain independently?"] , practice: "Write three values, three relationship needs, three flexible preferences and three behaviours you will not accept. Revisit the list as you learn." },
  { title: "Choose with discernment", summary: "Look at behaviour over time, ask honest questions and retain the freedom to say no.", sections: [
    ["Signs of healthy partnership", "Look for respect for your decisions, consistency between words and actions, kindness under stress, accountability without humiliation, respect for boundaries, shared effort and the ability to disagree without intimidation. A good partner need not be flawless; they need to be willing to take responsibility and grow."],
    ["Warning signs to take seriously", "Repeated dishonesty, contempt, threats, intimidation, coercive control, isolation, monitoring, financial restriction, sexual pressure, stalking, humiliation or retaliation when you say no are serious concerns. Jealousy is not proof of love. Apologies without changed behaviour are not repair."],
    ["Move at a pace that protects choice", "Pressure to rush commitment, share passwords, move in, marry, become pregnant, transfer money or cut off friends deserves attention. You may take time, seek advice and decline. If you feel unsafe, prioritise safety planning rather than confronting the person alone."]
  ], prompts:["Do actions match the commitments being made?","Can I express a different opinion without fear?","Am I being pressured to make a decision before I am ready?"] , practice: "After important conversations, note whether actions over time match the commitments made." },
  { title: "Communication, listening and boundaries", summary: "Make needs clear, listen accurately and protect your dignity without trying to control another adult.", sections: [
    ["A clear conversation structure", "Try: “When [specific event] happens, I feel [emotion]. The impact is [impact]. I would like [specific request]. Can we discuss what would work for both of us?” Keep examples concrete. Avoid insults, mind-reading and absolute claims."],
    ["Listen to understand", "Reflect what you heard before defending your position: “What I hear you saying is…” Ask whether you understood correctly. Curiosity does not require agreement. Acknowledge impact even when intent was different."],
    ["Boundaries are about your choices", "A boundary explains what you will do to protect your wellbeing; it is not a tool for controlling another adult. Examples: “I will continue when we can speak without insults”; “I do not share my passwords”; “I need time to consider that request.”"]
  ], prompts:["What is one issue I need to communicate more clearly?","What request could I make without blame or accusation?","What action will protect my boundary if it is ignored?"] , practice: "Choose one low-risk issue. Write the facts, feeling, need and request before discussing it. Do not use a communication exercise where there is intimidation or abuse." },
  { title: "Conflict, trust and rebuilding", summary: "Disagreement is normal. Harmful behaviour is not made acceptable by calling it conflict.", sections: [
    ["De-escalate without avoiding the issue", "Notice early signs of escalation. If safe, pause, regulate and agree on a time to resume. Do not use silence as punishment or force someone to continue when overwhelmed. Return to the issue and identify one decision that needs to be made."],
    ["Trust grows through behaviour", "Trust grows through repeated reliability, honesty, respect for boundaries and follow-through. After betrayal, the person who caused harm is responsible for ending harmful behaviour, telling the truth relevant to repair, accepting consequences and demonstrating change over time."],
    ["Rebuilding is optional", "No one owes reconciliation. Couples counselling may help when both people can participate freely and safely. It is not an appropriate first response where coercive control, intimidation or violence makes honest participation unsafe."]
  ], prompts:["What observable behaviour would demonstrate genuine repair?","What support do I need before making a decision?","What will I do if the harmful behaviour continues?"] , practice: "Define one observable behaviour that would demonstrate repair. Decide what you will do if it does not occur." },
  { title: "Intimacy, consent and changing bodies", summary: "Intimacy is personal. Consent, health, comfort and freedom of choice come first.", sections: [
    ["Consent is active and ongoing", "Consent must be freely given, informed, specific and reversible. Marriage, dating, previous intimacy, gifts, financial support or silence do not create consent. A person can change their mind. Pressure, threats, fear or inability to choose freely undermine consent."],
    ["Talk without shame", "Discuss comfort, preferences, boundaries, contraception, STI testing, fertility intentions and concerns respectfully. No one should be shamed for low desire, no desire, disability, pain, past experiences or different values."],
    ["Health and life stages", "Pain during sex, bleeding, persistent dryness, changes in desire that cause distress or infection concerns deserve respectful clinical care. Pregnancy, postpartum recovery, breastfeeding, menopause, chronic illness, disability and medication may change comfort and desire."]
  ], prompts:["What helps me feel safe, respected and comfortable?","What health question would I like to discuss with a qualified clinician?","How can we discuss intimacy without pressure or shame?"] , practice: "Write down what helps you feel safe, respected and comfortable. Share only what you choose, with someone who respects your autonomy." },
  { title: "Partnership, parenting, money and care", summary: "Affection cannot replace fair agreements about money, household work and caregiving.", sections: [
    ["Share the invisible work", "List recurring tasks: meals, appointments, childcare, elder care, cleaning, budgeting, emotional support and family coordination. Discuss who owns each task from planning through completion. Fairness means recognising the work and negotiating a sustainable distribution."],
    ["Financial transparency", "Discuss income, debts, obligations, spending values, savings and risk. Agree what is shared and what remains individual. Maintain access to your own identity documents, financial information and trusted support. Financial control, forced debt or restriction of money can be forms of abuse."],
    ["Parenting and extended family", "Agree on core values, routines, discipline, education and how disagreements will be handled away from children when possible. Children should not be used as messengers or bargaining tools. Respect for family and culture can coexist with adult boundaries."]
  ], prompts:["Which responsibilities are currently invisible or unevenly shared?","What money conversation would improve clarity and safety?","What boundary would help protect children from adult conflict?"] , practice: "Hold a practical household meeting. List responsibilities, identify overload and agree on one change to test for two weeks." },
  { title: "When relationships change or end", summary: "Separation, divorce, bereavement, illness and changing circumstances can reshape relationships and identity.", sections: [
    ["If considering separation", "Think through immediate safety, housing, finances, important documents, children, healthcare, legal questions and trusted support. Legal rights vary by location; seek qualified local legal advice. If there is abuse, specialist safety planning matters."],
    ["If you are grieving", "Loss can affect sleep, concentration, appetite, identity, faith and relationships. Allow different emotions without judging them. Practical support—meals, transport, childcare, company and help with paperwork—can be as valuable as words."],
    ["Rebuilding a life", "Reconnect with supportive people, review practical needs, make small routines, seek counselling if helpful and allow new interests to develop. You do not need to rush into another relationship. A fulfilling future can include partnership, friendship, family, community, vocation or chosen solitude."]
  ], prompts:["What practical support would make this season easier?","Who can offer safe emotional or practical support?","What is one small routine that could help me regain steadiness?"] , practice: "Identify three people or services you could contact for practical, emotional or professional support." },
  { title: "Safety, coercion and help-seeking", summary: "Abuse is not a communication problem. Your safety and freedom matter.", sections: [
    ["Recognise coercive behaviour", "Abuse may include physical or sexual violence, threats, stalking, coercive control, digital monitoring, isolation, humiliation, reproductive coercion or financial control. Responsibility belongs to the person choosing abusive behaviour."],
    ["Safety before relationship exercises", "If you fear retaliation, do not use a boundary script, confrontation, shared worksheet or couples exercise that could increase danger. Consider speaking privately with a trusted person or specialist service using a device the other person cannot monitor."],
    ["Build support carefully", "A specialist advocate can help consider emergency contacts, safe places, transport, essential medication, documents, children or dependants, money, pets, code words and digital safety. If there is immediate danger, contact local emergency services or go to a safer place if possible."]
  ], prompts:["Who could I contact privately if I needed support?","What is a safer way to seek help if my device may be monitored?","Is there any exercise on this page I should skip to protect my safety?"] , practice: "Save a trusted contact and identify a safe way to seek help. If this topic is personally relevant, you can skip the exercise and prioritise immediate safety." }
];

const readRelationshipReflections = (): Record<string, string> => {
  try {
    const raw = localStorage.getItem("wwg-relationship-reflections");
    const value: unknown = raw ? JSON.parse(raw) : {};
    if (!value || typeof value !== "object" || Array.isArray(value)) return {};
    return Object.entries(value).reduce<Record<string, string>>((safe, [key, item]) => {
      const validKey = modules.some((_, moduleIndex) => [0, 1, 2].some(promptIndex => key === String(moduleIndex) + "-" + String(promptIndex)));
      if (typeof item === "string" && validKey) safe[key] = item.slice(0, 5000);
      return safe;
    }, {});
  } catch {
    return {};
  }
};

const readRelationshipProgress = (): number[] => {
  try {
    const raw = localStorage.getItem("wwg-relationship-completed");
    const value: unknown = raw ? JSON.parse(raw) : [];
    return Array.isArray(value) ? [...new Set(value.filter((id): id is number => Number.isInteger(id) && id >= 0 && id < modules.length))].sort((a, b) => a - b) : [];
  } catch {
    return [];
  }
};

export default function Relationships() {
  const [active, setActive] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>(readRelationshipReflections);
  const [completed, setCompleted] = useState<number[]>(readRelationshipProgress);
  const [storageWarning, setStorageWarning] = useState(false);
  const current = modules[active];
  const progress = useMemo(() => Math.round((completed.length / modules.length) * 100), [completed]);
  const toggleCompleted = () => {
    const next = completed.includes(active) ? completed.filter((id) => id !== active) : [...completed, active].sort((a, b) => a - b);
    try {
      localStorage.setItem("wwg-relationship-completed", JSON.stringify(next));
      setCompleted(next);
      setStorageWarning(false);
      setStorageWarning(false);
    } catch {
      setStorageWarning(true);
    }
  };
  return (
    <section className="wow-section wwg-relationships" aria-labelledby="wwg-relationships-title">
      <span className="wow-kicker">WHOLE WOMAN GLOBAL · RELATIONSHIPS & PARTNERSHIP</span>
      <h1 id="wwg-relationships-title">Build relationships with wisdom, dignity and care.</h1>
      <p>For women who are single, dating, married, separated, divorced, widowed, parenting, caregiving or choosing another path. You deserve knowledge, choice and respect in every season.</p>
      <div className="wow-info"><strong>Start here:</strong> This is educational material, not therapy, legal advice or a safety service. You can skip any reflection. If you fear a person's reaction or feel controlled, do not use communication exercises that could put you at risk. Prioritise private, specialist support.</div>
      <div className="wwg-relationship-progress"><div><strong>{completed.length} of {modules.length} modules completed</strong><span>{progress}% learning progress</span></div><div role="progressbar" aria-label="Completed relationship modules" aria-valuemin={0} aria-valuemax={modules.length} aria-valuenow={completed.length}><span style={{width: progress + "%"}} /></div></div>
      <div className="wwg-relationship-layout">
        <nav className="wwg-relationship-nav" aria-label="Relationship learning modules">
          {modules.map((module, index) => <button type="button" key={module.title} className={active === index ? "selected" : ""} aria-current={active === index ? "step" : undefined} onClick={() => setActive(index)}><span>{String(index + 1).padStart(2,"0")}</span>{module.title}{completed.includes(index) && <span className="wwg-relationship-complete" aria-label="Completed">✓</span>}</button>)}
        </nav>
        <article className="wow-card wwg-relationship-content">
          <span className="wow-kicker">MODULE {String(active + 1).padStart(2,"0")}</span>
          <h2>{current.title}</h2>
          <p>{current.summary}</p>
          {current.sections.map(([heading, body], index) => <section className="wwg-teaching-section" key={heading}><h3>{index + 1}. {heading}</h3><p>{body}</p></section>)}
          <div className="wwg-reflection">
            <h3>Reflect at your own pace</h3>
            <p>You may answer any question, skip any question or return later. Your reflections are private to this browser profile.</p>
            {storageWarning && <p role="alert" className="wwg-storage-warning">This browser could not save your latest reflection. Your answer remains visible while this page is open. Please copy it somewhere safe before leaving this page.</p>}
            <ol>{current.prompts.map((prompt, index) => {
              const key = String(active) + "-" + String(index);
              return <li key={key}>
                <label className="wwg-relationship-reflection-label" htmlFor={"wwg-relationship-reflection-" + key}>{prompt}</label>
                <textarea id={"wwg-relationship-reflection-" + key} rows={3} maxLength={5000} value={answers[key] ?? ""} onChange={(event) => {
                  const next = { ...answers, [key]: event.target.value.slice(0, 5000) };
                  setAnswers(next);
                  try {
                    localStorage.setItem("wwg-relationship-reflections", JSON.stringify(next));
                    setStorageWarning(false);
                  } catch {
                    setStorageWarning(true);
                  }
                }} placeholder="Write only what feels safe and useful to you." />
              </li>;
            })}</ol>
            <p className="wwg-reflection-privacy">These reflections are stored in this browser on this device. They are not sent to an account or server. Browser storage is not encrypted; avoid recording sensitive details on shared or monitored devices. If someone may monitor your device, do not enter safety-sensitive information here. Use the Journal data-export control if you want a backup.</p>
          </div>
          <div className="wwg-practice"><h3>Practical exercise</h3><p>{current.practice}</p><p>You may adapt, postpone or skip this exercise. If it could increase risk or distress, prioritise your safety and seek appropriate support.</p></div>
          <div className="wwg-relationship-actions"><button type="button" className="wow-primary" onClick={toggleCompleted}>{completed.includes(active) ? "Mark module as not completed" : "Mark module as completed"}</button><button type="button" className="wow-primary" disabled={active === 0} onClick={() => setActive((value) => value - 1)}>Previous module</button><button type="button" className="wow-primary" disabled={active === modules.length - 1} onClick={() => setActive((value) => value + 1)}>Next module</button></div>
        </article>
      </div>
      <p className="wwg-signoff">Healthy connection should never require you to abandon your dignity or safety.</p>
    </section>
  );
}
