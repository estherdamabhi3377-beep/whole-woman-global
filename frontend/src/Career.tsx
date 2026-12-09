import React, { useMemo, useState } from "react";

type CareerModule = {
  title: string;
  summary: string;
  sections: [string, string][];
  prompts: string[];
  practice: string;
};

const modules: CareerModule[] = [
  {
    title: "Recognise your strengths and direction",
    summary: "Career development starts with understanding what you can contribute, what matters to you and the conditions in which you can do your best work.",
    sections: [
      ["Notice the skills you already use", "Include skills gained through paid work, education, volunteering, caregiving, community responsibilities, creative projects and everyday problem-solving. Communication, planning, organising, teaching, analysis, care, negotiation and practical skills all have value."],
      ["Separate interests from evidence", "An interest can suggest a direction, but explore whether there is a real role, customer need or learning route behind it. Gather evidence from tasks you enjoy, feedback you have received, results you have achieved and problems you can solve."],
      ["Consider the life you are building", "Reflect on income needs, location, accessibility, caregiving, health, safety, flexibility, values and time. A sustainable career should fit real circumstances; it does not need to follow someone else's timeline."]
    ],
    prompts: ["What do people regularly rely on me to do well?", "Which tasks give me energy, and which conditions help me work effectively?", "What responsibilities or practical constraints should my next career step respect?"],
    practice: "Create a skills inventory with three columns: skill, an example of using it and evidence of the result. Choose two strengths to develop further."
  },
  {
    title: "Set career goals and a realistic development plan",
    summary: "A useful career goal identifies a direction and the next action, while allowing room to learn and adjust.",
    sections: [
      ["Define the direction", "You might want to enter a field, return to work, change roles, gain responsibility, improve earnings, build a portfolio, study or become self-employed. Describe what you want to change and why."],
      ["Break the goal into milestones", "Identify the skills, experience, qualifications, relationships or evidence required. Turn these into manageable steps with dates you can review. A goal is a guide, not a reason to ignore health, safety or essential responsibilities."],
      ["Review progress with evidence", "Track applications, completed projects, new skills, conversations, interviews, feedback and outcomes. If a route is not working, review the evidence and change the approach rather than assuming you have failed."]
    ],
    prompts: ["What would meaningful progress look like in the next three months?", "What skill, qualification or experience is genuinely required?", "How will I know whether my plan is working?"],
    practice: "Write one career goal, three milestones, a first action you can take this week and a review date. Keep the plan flexible."
  },
  {
    title: "Prepare a clear CV, résumé and professional portfolio",
    summary: "Your application documents should help an employer or client quickly understand the value you can offer.",
    sections: [
      ["Make your CV relevant and truthful", "Use a clear layout, consistent dates and concise descriptions. Prioritise experience and skills relevant to the opportunity. Follow local expectations for length, personal information and format; do not include sensitive details that are not required."],
      ["Describe achievements with evidence", "Explain the situation, what you did and the result. Use numbers only when accurate and explain your contribution honestly. If you have limited formal employment, include relevant projects, placements, volunteering, training and transferable experience."],
      ["Build a portfolio safely", "A portfolio may include writing, designs, case studies, presentations, code, teaching materials or project summaries. Remove confidential information, client data and private workplace material unless you have explicit permission to share it."]
    ],
    prompts: ["Which two achievements best demonstrate the value I can offer?", "What experience outside formal employment is relevant?", "Does my CV protect private information and accurately represent my contribution?"],
    practice: "Draft a short professional profile and three achievement statements. Tailor them to one real opportunity without exaggerating qualifications or experience."
  },
  {
    title: "Search for opportunities and build professional connections",
    summary: "A thoughtful search combines reliable sources, targeted applications, relationships and careful verification.",
    sections: [
      ["Use more than one search route", "Explore employer career pages, reputable job boards, professional associations, public employment services, alumni networks, referrals and community opportunities. Check the closing date and application instructions directly with the organisation."],
      ["Make applications targeted", "Compare the role requirements with your evidence. Adapt your CV and cover letter to the opportunity. Keep a record of the organisation, role, date, documents sent, contact route and follow-up date."],
      ["Network with clarity and respect", "A useful professional introduction explains what you do, the kind of opportunity or insight you seek and what you can contribute. Build genuine professional relationships; do not pressure people or assume that a connection guarantees a job."]
    ],
    prompts: ["Which organisations or sectors genuinely match my skills and goals?", "What evidence should I tailor for the next application?", "Who could offer a useful professional conversation or informed feedback?"],
    practice: "Create a simple opportunity tracker with organisation, role, verified source, deadline, application status and next action. Verify employers before sharing personal documents."
  },
  {
    title: "Prepare for interviews and selection processes",
    summary: "Preparation helps you communicate your experience clearly and assess whether the role is right for you.",
    sections: [
      ["Understand the role and organisation", "Review the job description, organisation's official information, responsibilities and stated values. Prepare questions about expectations, team structure, supervision, working arrangements and how success is assessed."],
      ["Use clear examples", "Prepare examples that explain the context, your responsibility, the action you took and the outcome. Be honest about team contributions, mistakes, lessons and what you would do differently."],
      ["Assess the opportunity too", "Notice whether the process is respectful, transparent and consistent. Clarify pay, hours, location, contract type, probation, travel, equipment, safety and any costs before accepting. A legitimate employer should not ask you to pay to secure a job."]
    ],
    prompts: ["Which examples demonstrate my skills most clearly?", "What questions will help me understand the role and working conditions?", "What would make me pause or seek clarification before accepting an offer?"],
    practice: "Prepare a 60-second introduction, three evidence-based examples and five questions for the interviewer. Practise aloud and adapt the wording so it sounds natural."
  },
  {
    title: "Understand pay, contracts and negotiate professionally",
    summary: "Pay discussions are part of understanding the full value, conditions and obligations of a role.",
    sections: [
      ["Research the full package", "Where reliable information is available, compare salary ranges, benefits, working hours, location, leave, pension or retirement contributions, insurance, bonuses and other conditions. Distinguish guaranteed pay from discretionary or performance-based amounts."],
      ["Prepare a clear conversation", "Explain the value and relevant experience you bring. State a researched range where appropriate and ask for time to review a written offer. Negotiation may also involve flexibility, development support, responsibilities or a review date."],
      ["Read before signing", "Check job title, duties, pay, payment dates, hours, leave, probation, confidentiality, intellectual property, termination, restrictive clauses and dispute processes. Employment law differs by location; obtain qualified local advice if terms are unclear or consequential."]
    ],
    prompts: ["What is the full compensation and conditions package?", "Which terms matter most to my financial and personal circumstances?", "What questions or changes should I raise before agreeing?"],
    practice: "Write a short negotiation plan: your evidence, researched range, preferred outcome, acceptable alternatives and questions about unclear terms."
  },
  {
    title: "Protect your rights, wellbeing and safety at work",
    summary: "Professional growth should not require accepting harassment, discrimination, unsafe conditions or exploitation.",
    sections: [
      ["Recognise concerning conduct", "Bullying, harassment, discrimination, retaliation, coercion, wage withholding, unsafe tasks and pressure to work without agreed pay may require action. Keep a factual record where it is safe to do so."],
      ["Know where to seek support", "Policies, HR, worker representatives, unions, professional bodies, labour authorities, legal aid and trusted advisers may provide different forms of support. Routes and protections vary by country and workplace."],
      ["Protect digital and personal information", "Use secure accounts, strong unique passwords and available multi-factor authentication. Be cautious with identity documents, personal data, work devices and requests to transfer money. Never share passwords, PINs or one-time verification codes."]
    ],
    prompts: ["Do I know the policies and reporting channels relevant to my workplace?", "What would help me document a concern safely?", "Which trusted or official support route could I use if I needed help?"],
    practice: "Identify two official or trusted support routes relevant to your location and workplace. Save their verified contact details privately. If reporting could expose you to danger, seek confidential advice before acting."
  },
  {
    title: "Test a business idea and understand customers",
    summary: "A business begins with a real customer problem and a deliverable offer—not simply a logo, social-media page or promise of quick income.",
    sections: [
      ["Identify a customer and a need", "Describe who might use the product or service, what problem they have, how they solve it now and why an alternative could help. Different customer groups may have different needs and ability to pay."],
      ["Validate before investing heavily", "Speak with potential customers, observe existing alternatives and test a small version of the offer. Distinguish genuine purchase interest from compliments, survey answers or online engagement."],
      ["Understand costs and responsible delivery", "Estimate materials, time, transport, packaging, platform charges, taxes, refunds, maintenance and other costs. Consider quality, accessibility, privacy, safety, permissions and any licences required."]
    ],
    prompts: ["Who is the specific customer and what problem do they need solved?", "What evidence suggests they would pay for this offer?", "What is the smallest affordable test that could teach me something useful?"],
    practice: "Complete a one-page idea test: customer, problem, offer, alternatives, price hypothesis, direct costs, first test and a maximum amount you can afford to lose."
  },
  {
    title: "Run and grow a business responsibly",
    summary: "Sustainable business practice depends on honest records, reliable delivery, fair treatment and decisions grounded in evidence.",
    sections: [
      ["Keep business money and records clear", "Track sales, costs, stock, debts, refunds, taxes and money owed. Revenue is not profit. Where practical and lawful, separate business and personal finances and keep receipts and agreements."],
      ["Build trust with customers", "Use accurate descriptions, transparent pricing, clear delivery times, accessible communication and fair complaint handling. Protect customer information and obtain permission before using testimonials, photographs or personal stories."],
      ["Grow at a manageable pace", "Review customer feedback, cash flow, capacity and quality before expanding. Understand local registration, tax, employment, consumer-protection and intellectual-property requirements through official sources and qualified advisers."]
    ],
    prompts: ["Which records do I need to maintain consistently?", "How will customers know exactly what they are paying for and receiving?", "What evidence would justify expanding, changing or pausing the business?"],
    practice: "Create a weekly business review with sales, direct costs, other expenses, customer feedback, outstanding obligations and one decision for the coming week."
  }
];

const readSaved = (): Record<string, string> => {
  try {
    const raw = localStorage.getItem("wwg-career-reflections");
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
const readCompleted = (): number[] => {
  try {
    const raw = localStorage.getItem("wwg-career-completed");
    const value: unknown = raw ? JSON.parse(raw) : [];
    return Array.isArray(value) ? [...new Set(value.filter((id): id is number => Number.isInteger(id) && id >= 0 && id < modules.length))].sort((a, b) => a - b) : [];
  } catch { return []; }
};

export default function Career() {
  const [active, setActive] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>(readSaved);
  const [completed, setCompleted] = useState<number[]>(readCompleted);
  const [storageWarning, setStorageWarning] = useState(false);
  const [goal, setGoal] = useState("");
  const [strength, setStrength] = useState("");
  const [evidence, setEvidence] = useState("");
  const [nextStep, setNextStep] = useState("");
  const [reviewDate, setReviewDate] = useState("");
  const [ideaCustomer, setIdeaCustomer] = useState("");
  const [ideaProblem, setIdeaProblem] = useState("");
  const [ideaOffer, setIdeaOffer] = useState("");
  const [ideaCost, setIdeaCost] = useState("");
  const [ideaTest, setIdeaTest] = useState("");
  const current = modules[active];
  const progress = useMemo(() => Math.round(completed.length / modules.length * 100), [completed]);
  const saveAnswer = (key: string, value: string) => {
    const next = { ...answers, [key]: value };
    setAnswers(next);
    try { localStorage.setItem("wwg-career-reflections", JSON.stringify(next)); setStorageWarning(false); }
    catch { setStorageWarning(true); }
  };
  const toggleCompleted = () => {
    const next = completed.includes(active) ? completed.filter((id) => id !== active) : [...completed, active].sort((a, b) => a - b);
    try { localStorage.setItem("wwg-career-completed", JSON.stringify(next));
      setCompleted(next); setStorageWarning(false); }
    catch { setStorageWarning(true); }
  };
  const careerPlan: [string, string][] = [
    ["Career goal", goal], ["Strengths to use", strength], ["Evidence or experience", evidence], ["Next action", nextStep], ["Review date", reviewDate]
  ];
  const businessPlan: [string, string][] = [
    ["Customer", ideaCustomer], ["Problem", ideaProblem], ["Offer", ideaOffer], ["Estimated test cost", ideaCost], ["Small test", ideaTest]
  ];
  const copyPlan = (items: [string, string][]) => {
    const content = items.map(([label, value]) => label + ": " + (value.trim() || "Not completed")).join("\n");
    if (navigator.clipboard?.writeText) navigator.clipboard.writeText(content).then(() => alert("Your plan has been copied. Store it somewhere private."), () => alert("Copy was unavailable. Select and copy your plan manually."));
    else alert("Copy is unavailable in this browser. Select and copy your plan manually.");
  };

  return (
    <section className="wow-section wwg-career" aria-labelledby="wwg-career-title">
      <span className="wow-kicker">WHOLE WOMAN GLOBAL · CAREER & ENTREPRENEURSHIP</span>
      <h1 id="wwg-career-title">Build meaningful work, confidence and opportunity.</h1>
      <p>Explore your strengths, prepare for work, develop professionally and test business ideas with care. This pathway welcomes women at different stages, including students, women returning to work, employees, professionals and aspiring entrepreneurs.</p>
      <div className="wow-info"><strong>Important:</strong> This is general education, not a promise of employment, business success, funding or income. It is not legal, tax, immigration, accounting or regulated professional advice. Employment and business rules differ by country; verify requirements through official local sources and seek qualified advice for individual decisions.</div>
      <div className="wow-info"><strong>Protect yourself:</strong> Do not enter passwords, PINs, one-time codes, bank details, identity numbers, confidential employer information or private customer data. Reflections and progress are stored in this browser only; they are not encrypted or synchronised. Avoid using this feature on shared or monitored devices.</div>

      <section className="wwg-career-tool" aria-labelledby="wwg-career-planner-title">
        <span className="wow-kicker">PRACTICAL TOOL</span><h2 id="wwg-career-planner-title">My next career step</h2>
        <p>Turn an idea into a small, clear action. Complete only the fields that are useful to you.</p>
        <div className="wwg-career-fields">
          <label>My career goal<input value={goal} onChange={(event) => setGoal(event.target.value)} placeholder="For example: prepare for a project coordinator role" /></label>
          <label>Strengths I want to use<input value={strength} onChange={(event) => setStrength(event.target.value)} placeholder="For example: organising, analysis, communication" /></label>
          <label className="wide">Evidence or experience I can demonstrate<textarea rows={2} value={evidence} onChange={(event) => setEvidence(event.target.value)} placeholder="Projects, results, training, volunteering or work examples" /></label>
          <label>My next action<input value={nextStep} onChange={(event) => setNextStep(event.target.value)} placeholder="One realistic action" /></label>
          <label>Review date<input type="date" value={reviewDate} onChange={(event) => setReviewDate(event.target.value)} /></label>
        </div>
        <div className="wwg-career-actions"><button type="button" className="wow-primary" onClick={() => copyPlan(careerPlan)}>Copy my career plan</button><button type="button" className="wow-primary" onClick={() => {setGoal("");setStrength("");setEvidence("");setNextStep("");setReviewDate("");}}>Clear planner</button></div>
      </section>

      <section className="wwg-career-tool" aria-labelledby="wwg-business-test-title">
        <span className="wow-kicker">BUSINESS IDEA TEST</span><h2 id="wwg-business-test-title">Start with a customer problem</h2>
        <p>Before spending significantly, clarify who you want to serve, what they need and how you can test your idea affordably.</p>
        <div className="wwg-career-fields">
          <label>Who is the customer?<input value={ideaCustomer} onChange={(event) => setIdeaCustomer(event.target.value)} placeholder="Describe a specific customer group" /></label>
          <label>What problem do they have?<input value={ideaProblem} onChange={(event) => setIdeaProblem(event.target.value)} placeholder="Describe the need you have observed" /></label>
          <label className="wide">What product or service could help?<textarea rows={2} value={ideaOffer} onChange={(event) => setIdeaOffer(event.target.value)} placeholder="Explain the offer and the value it provides" /></label>
          <label>Estimated test cost<input value={ideaCost} onChange={(event) => setIdeaCost(event.target.value)} placeholder="Optional estimate and currency" /></label>
          <label>Smallest useful test<input value={ideaTest} onChange={(event) => setIdeaTest(event.target.value)} placeholder="For example: interview five potential customers" /></label>
        </div>
        <div className="wwg-career-actions"><button type="button" className="wow-primary" onClick={() => copyPlan(businessPlan)}>Copy my business test</button><button type="button" className="wow-primary" onClick={() => {setIdeaCustomer("");setIdeaProblem("");setIdeaOffer("");setIdeaCost("");setIdeaTest("");}}>Clear business test</button></div>
      </section>

      <div className="wwg-relationship-progress"><div><strong>{completed.length} of {modules.length} modules completed</strong><span>{progress}% learning progress</span></div><div role="progressbar" aria-label="Completed Career and Entrepreneurship modules" aria-valuemin={0} aria-valuemax={modules.length} aria-valuenow={completed.length}><span style={{width: progress + "%"}} /></div></div>
      <div className="wwg-relationship-layout">
        <nav className="wwg-relationship-nav" aria-label="Career and Entrepreneurship modules">
          {modules.map((module, index) => <button type="button" key={module.title} className={active === index ? "selected" : ""} aria-current={active === index ? "step" : undefined} onClick={() => setActive(index)}><span>{String(index + 1).padStart(2, "0")}</span>{module.title}{completed.includes(index) && <span className="wwg-relationship-complete" aria-label="Completed">✓</span>}</button>)}
        </nav>
        <article className="wow-card wwg-relationship-content">
          <span className="wow-kicker">MODULE {String(active + 1).padStart(2, "0")}</span>
          <h2>{current.title}</h2><p>{current.summary}</p>
          {current.sections.map(([heading, body], index) => <section className="wwg-teaching-section" key={heading}><h3>{index + 1}. {heading}</h3><p>{body}</p></section>)}
          <div className="wwg-reflection"><h3>Reflect at your own pace</h3><p>Answer only what you choose. You can skip a question and return later.</p>
            {storageWarning && <p role="alert" className="wwg-storage-warning">This browser could not save your latest change. Your text remains visible while this page is open. Copy it somewhere safe before leaving if you need to keep it.</p>}
            <ol>{current.prompts.map((prompt, index) => {const key = String(active) + "-" + String(index);return <li key={key}><label className="wwg-relationship-reflection-label" htmlFor={"wwg-career-reflection-" + key}>{prompt}</label><textarea id={"wwg-career-reflection-" + key} rows={3} maxLength={5000} value={answers[key] ?? ""} onChange={(event) => saveAnswer(key, event.target.value.slice(0, 5000))} placeholder="Write only what is safe and useful for you." /></li>;})}</ol>
            <p className="wwg-reflection-privacy">Reflections are stored in this browser on this device. They are not sent to an account or server. Browser storage is not encrypted. Do not record private employment, financial or customer information here.</p>
          </div>
          <div className="wwg-practice"><h3>Practical step</h3><p>{current.practice}</p><p>Adapt this exercise to your circumstances. You may postpone or skip it. For legal, tax, employment or regulated decisions, seek qualified local advice.</p></div>
          <div className="wwg-relationship-actions"><button type="button" className="wow-primary" onClick={toggleCompleted}>{completed.includes(active) ? "Mark module as not completed" : "Mark module as completed"}</button><button type="button" className="wow-primary" disabled={active === 0} onClick={() => setActive((value) => value - 1)}>Previous module</button><button type="button" className="wow-primary" disabled={active === modules.length - 1} onClick={() => setActive((value) => value + 1)}>Next module</button></div>
        </article>
      </div>
      <p className="wwg-signoff">Your work has value. Your path can grow one informed step at a time.</p>
    </section>
  );
}
