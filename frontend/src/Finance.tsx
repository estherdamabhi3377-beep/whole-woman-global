import React, { useMemo, useState } from "react";

type FinanceModule = {
  title: string;
  summary: string;
  sections: [string, string][];
  prompts: string[];
  practice: string;
};

const modules: FinanceModule[] = [
  {
    title: "Understand your financial starting point",
    summary: "Begin with clarity, not criticism. Understand what comes in, what goes out, what is owed and which responsibilities depend on you.",
    sections: [
      ["Income and resources", "Record regular and variable income, business receipts, occasional work and support where applicable. Separate money received from money available after costs and commitments. Do not count uncertain future income as if it has arrived."],
      ["Expenses and commitments", "List fixed costs, variable essentials, flexible spending, annual or seasonal costs, debt repayments and support given to others. Include transport, data, healthcare, education, caregiving and small recurring charges."],
      ["Assets, debts and a simple snapshot", "An asset is something of value you own or have a claim to. A liability is an amount you owe. Note approximate values, balances, due dates and obligations only where useful and safe. A financial snapshot is a planning tool, not a measure of your worth."]
    ],
    prompts: ["What do I know about my current financial position?", "Which figures or documents do I need to gather?", "Which financial responsibilities are not visible in my current budget?"],
    practice: "Create a one-page financial snapshot using approximate figures. Mark anything uncertain so you can verify it later. Keep the record somewhere private."
  },
  {
    title: "Build a spending plan that works in real life",
    summary: "A spending plan should reflect actual income, real responsibilities and the life you are living—not an ideal month.",
    sections: [
      ["Start with money available", "Use income that is reasonably expected and distinguish it from uncertain or one-off money. If income changes, plan conservatively and review the plan when money arrives. Do not commit the same money to several purposes."],
      ["Make essential and irregular costs visible", "Identify housing, food, utilities, transport, healthcare, education, care and required repayments. Include repairs, school terms, annual fees and seasonal costs. Irregular expenses are still real expenses."],
      ["Choose a method you can maintain", "A written list, spreadsheet, calendar, envelope method or budgeting application can work. Choose a method you can use consistently and safely. If essential costs exceed income, seek practical support rather than blaming yourself for a budget that cannot balance."]
    ],
    prompts: ["Which spending categories need clearer planning?", "What irregular expense repeatedly surprises me?", "What one change would make my plan more realistic?"],
    practice: "Prepare a four-week spending plan. Review it weekly without judgement and adjust it when real circumstances change."
  },
  {
    title: "Savings, resilience and emergency planning",
    summary: "Savings can create flexibility, but not everyone can save immediately. Stability and essential needs come first.",
    sections: [
      ["Give savings a purpose", "Possible purposes include an emergency reserve, planned annual costs, education, business equipment, relocation, caregiving or retirement. Separate short-term money from longer-term goals where practical."],
      ["Start with a realistic step", "A small repeatable amount can establish a habit when essentials are covered. If income is irregular, consider saving after money is received rather than promising an amount before it arrives. There is no universal savings percentage."],
      ["Understand access and foreseeable shocks", "Consider how quickly you can access funds, provider charges and protections, and risks such as illness, job loss, repairs or business interruption. Insurance has exclusions, conditions and limits; read policy documents carefully."]
    ],
    prompts: ["What unexpected expense would be hardest for me to manage?", "What reserve goal is realistic in my present circumstances?", "Where could emergency funds be kept safely and accessibly?"],
    practice: "Choose one savings purpose. Write the target, why it matters, a realistic contribution method and a review date. If saving is not currently possible, identify one step towards greater stability."
  },
  {
    title: "Understand debt, credit and repayment choices",
    summary: "Borrowing creates an obligation. Understand the full cost and consequences before accepting credit.",
    sections: [
      ["Know the full cost", "Ask how much you will receive, the total amount to repay, interest and fees, due dates, late consequences, collateral or guarantor requirements and early repayment terms. Read the agreement and keep a copy."],
      ["Prioritise debts thoughtfully", "List balances, minimum payments, rates or charges, due dates and arrears. Repayment strategies may focus on the highest-cost debt or the smallest balance. The suitable approach depends on interest, penalties, legal consequences and cash flow."],
      ["If repayment becomes difficult", "Contact the lender through verified official channels where safe. Ask about legitimate hardship options and get agreements in writing. Avoid anyone promising to erase debt or repair a credit record instantly for an upfront fee."]
    ],
    prompts: ["Do I know the full cost and conditions of each debt I hold?", "Which repayment date or term needs attention?", "What questions must I ask before taking another loan?"],
    practice: "Make a debt summary. Verify each balance and repayment term using official statements or lender channels. Seek qualified local advice if repayment is unaffordable."
  },
  {
    title: "Protect your money and recognise financial abuse",
    summary: "Financial safety includes protecting identity, accounts, devices, documents and your freedom to make decisions.",
    sections: [
      ["Recognise common fraud tactics", "Pause when someone promises guaranteed high returns, demands secrecy or urgency, requests passwords or one-time codes, asks you to transfer money to unlock a prize or job, or refuses clear written terms. A professional-looking website or testimonial does not prove legitimacy."],
      ["Protect accounts and identity", "Use unique passwords and available multi-factor authentication. Access services through verified official channels. Never share passwords, PINs, recovery phrases or verification codes. Report suspicious access promptly."],
      ["Understand financial abuse", "Taking wages, restricting access to money, forcing debt, confiscating documents, monitoring spending or sabotaging employment can be financial abuse. If monitoring or retaliation is possible, seek help privately and avoid actions that could increase danger."]
    ],
    prompts: ["Which accounts or documents need stronger protection?", "What pressure tactics would make me pause before sending money?", "Who could I contact safely if someone controlled my access to money?"],
    practice: "Create a financial-safety checklist. Verify the official contact details of your bank, wallet provider and relevant local consumer or financial regulator independently."
  },
  {
    title: "Earn, grow skills and navigate work",
    summary: "Income can come from employment, self-employment, business, professional services, creative work or a combination.",
    sections: [
      ["Identify strengths and useful skills", "List skills developed through education, work, volunteering, caregiving and personal projects. A skill becomes an income opportunity when there is a real need, a suitable employer or customer and a feasible way to deliver value."],
      ["Evaluate work opportunities", "Clarify responsibilities, pay, payment timing, working hours, costs, safety, ownership of work and termination terms. Watch for recruitment fees, requests to move money through personal accounts and vague job offers."],
      ["Prepare for negotiation and development", "Research realistic pay ranges where reliable local information exists. Document achievements and prepare a clear request. Choose training based on a credible goal, provider quality, cost and whether employers or customers value the outcome."]
    ],
    prompts: ["Which skills could solve a real problem for an employer or customer?", "What work conditions are essential for my safety and wellbeing?", "What evidence can I use to communicate the value of my work?"],
    practice: "Write a one-page skills inventory and identify one realistic next step: improve a portfolio, update a CV, request feedback, research a role or speak with a potential customer."
  },
  {
    title: "Build a business on evidence, not pressure",
    summary: "A business delivers value to customers in exchange for revenue. Revenue is not profit, and success is never guaranteed.",
    sections: [
      ["Start with a real customer problem", "Describe who the customer is, what problem they need solved, how they currently solve it and why they might choose your offer. Speak to potential customers. Compliments and social-media likes are not the same as paid demand."],
      ["Understand basic business economics", "Estimate start-up costs, recurring costs, materials, delivery, transaction charges, time, selling price, taxes and cash needed before customers pay. Gross margin, operating costs, cash flow and profit are different measures."],
      ["Test small and keep honest records", "A small pilot can reveal demand, quality issues and costs. Record sales, expenses, stock, refunds and money owed. Use clear pricing, written agreements and honest marketing. Avoid schemes where recruitment replaces genuine customer value."]
    ],
    prompts: ["Which customer problem can I solve reliably?", "What would it cost to test the idea on a small scale?", "What evidence would tell me to continue, change direction or stop?"],
    practice: "Draft a one-page business test: customer, problem, offer, price hypothesis, direct costs, test budget, first customer conversations and a maximum affordable loss."
  },
  {
    title: "Understand investing and long-term wealth building",
    summary: "Saving and investing serve different purposes. Investments can lose value, and no product is right for everyone.",
    sections: [
      ["Understand the foundations", "Before investing, consider essential expenses, high-cost debt, emergency needs, time horizon, ability to absorb loss and financial goals. Money needed soon for essential bills should not be exposed to risks that could prevent access."],
      ["Risk, return and diversification", "Risk includes market movements, inflation, currency changes, default, liquidity limits, fees and fraud. Diversification can reduce concentration risk but cannot eliminate loss."],
      ["Verify products and avoid pressure", "Ask how returns are generated, what fees apply, when money can be withdrawn and which regulator oversees the provider. Read official documents. Be wary of guaranteed profits, opaque schemes, unlicensed advisers and pressure to recruit friends."]
    ],
    prompts: ["What is the purpose and time horizon of money I might invest?", "What loss could I realistically withstand?", "Can I explain the fees, risks, provider and withdrawal conditions?"],
    practice: "Use a hypothetical investment to complete a due-diligence checklist without depositing money: provider, regulator, product, fees, risks, liquidity, documents and independent verification."
  },
  {
    title: "Prepare for insurance, retirement and later life",
    summary: "Long-term planning includes protecting against risks, understanding future income and preparing for changing responsibilities.",
    sections: [
      ["Understand insurance", "Insurance transfers specified risks under a contract in exchange for premiums. Policies have limits, exclusions, waiting periods, deductibles, conditions and claim requirements. Compare policy wording, not just advertisements."],
      ["Plan for retirement income", "Retirement arrangements may include public pensions, employer plans, personal savings, investments, property or business income. Learn the rules that apply to your country and verify records through official channels."],
      ["Consider care and changing circumstances", "Later-life planning may include healthcare, housing, caregiving, accessibility, dependants and legal documents. Rules for wills and powers of attorney vary by jurisdiction; seek qualified local advice."]
    ],
    prompts: ["Which future risks would have the greatest impact on me or people who depend on me?", "What pension, insurance or benefit information should I verify?", "Which long-term arrangements need qualified local advice?"],
    practice: "Create a later-life information checklist: current policies, pension statements, beneficiaries, essential documents and questions for a qualified adviser. Do not place private account details in the website journal."
  },
  {
    title: "Make financial decisions through changing life stages",
    summary: "Financial priorities change. There is no single correct timeline for education, work, marriage, parenting, business or retirement.",
    sections: [
      ["Students and working life", "Build money awareness, understand employment terms, protect identity and develop useful skills. Small informed habits matter more than comparison with people who have different resources."],
      ["Partnership, parenting and caregiving", "Discuss income, debts, spending, savings, dependants, privacy and decision-making. Recognise unpaid care as work. Shared accounts and borrowing create obligations that should be understood before signing."],
      ["Separation, migration and later life", "Gather accurate information about accounts, debts, benefits, property and obligations. Avoid rushed decisions under pressure. Cross-border work may involve exchange rates, transfer fees, tax residency and rules in more than one country."]
    ],
    prompts: ["Which life transition is affecting my financial priorities now?", "Who depends on my financial decisions, and what responsibilities are shared?", "What professional or trusted support would help me decide well?"],
    practice: "Create a one-year financial review with three priorities, one risk to prepare for, one skill or income opportunity to explore and one professional question to resolve."
  }
];

const readSaved = (): Record<string, string> => {
  try {
    const raw = localStorage.getItem("wwg-finance-reflections");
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
    const raw = localStorage.getItem("wwg-finance-completed");
    const value: unknown = raw ? JSON.parse(raw) : [];
    return Array.isArray(value) ? [...new Set(value.filter((id): id is number => Number.isInteger(id) && id >= 0 && id < modules.length))].sort((a, b) => a - b) : [];
  } catch { return []; }
};

export default function Finance() {
  const [active, setActive] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>(readSaved);
  const [completed, setCompleted] = useState<number[]>(readCompleted);
  const [storageWarning, setStorageWarning] = useState(false);
  const [money, setMoney] = useState({ housing: "", food: "", utilities: "", transport: "", healthCare: "", educationCare: "", debt: "", other: "", income: "" });
  const moneyFields: { key: keyof typeof money; label: string }[] = [
    { key: "income", label: "Total income available this month" },
    { key: "housing", label: "Housing and accommodation" },
    { key: "food", label: "Food and household essentials" },
    { key: "utilities", label: "Utilities and communication" },
    { key: "transport", label: "Transport" },
    { key: "healthCare", label: "Healthcare and care responsibilities" },
    { key: "educationCare", label: "Education and dependent care" },
    { key: "debt", label: "Debt and required repayments" },
    { key: "other", label: "Other essential commitments" }
  ];
  const moneyTotals = useMemo(() => {
    const amount = (value: string) => { if (value.trim() === "") return 0; const parsed = Number(value); return Number.isFinite(parsed) && parsed >= 0 && parsed <= 1_000_000_000_000 ? parsed : 0; };
    const income = amount(money.income);
    const expenses = moneyFields.filter((field) => field.key !== "income").reduce((total, field) => total + amount(money[field.key]), 0);
    return { income, expenses, remaining: income - expenses, hasInput: Object.values(money).some((value) => value.trim() !== "") };
  }, [money]);
  const current = modules[active];
  const progress = useMemo(() => Math.round(completed.length / modules.length * 100), [completed]);
  const saveAnswer = (key: string, value: string) => {
    const next = { ...answers, [key]: value };
    setAnswers(next);
    try {
      localStorage.setItem("wwg-finance-reflections", JSON.stringify(next));
      setStorageWarning(false);
    } catch {
      setStorageWarning(true);
    }
  };
  const toggleCompleted = () => {
    const next = completed.includes(active) ? completed.filter((id) => id !== active) : [...completed, active].sort((a, b) => a - b);
    try {
      localStorage.setItem("wwg-finance-completed", JSON.stringify(next));
      setCompleted(next);
      setStorageWarning(false);
    } catch {
      setStorageWarning(true);
    }
  };

  return (
    <section className="wow-section wwg-finance" aria-labelledby="wwg-finance-title">
      <span className="wow-kicker">WHOLE WOMAN GLOBAL · FINANCIAL EMPOWERMENT</span>
      <h1 id="wwg-finance-title">Build financial understanding, confidence and choice.</h1>
      <p>This learning pathway supports women at different income levels and life stages. Start where you are. Your financial circumstances are not a measure of your worth.</p>
      <div className="wow-info"><strong>Important:</strong> This is general financial education, not personal financial, investment, tax, pension, insurance, credit or legal advice. Rules differ by country. Verify providers and local requirements through official sources and seek appropriately qualified advice for individual decisions.</div>
      <div className="wow-info"><strong>Protect your information:</strong> Do not enter bank details, account numbers, passwords, PINs, one-time codes, identity documents or safety-sensitive information. Reflections are stored in this browser only; they are not encrypted or synchronised. Avoid using this feature on shared or monitored devices.</div>
      <section className="wow-card wwg-money-snapshot" aria-labelledby="wwg-money-snapshot-title">
        <span className="wow-kicker">A PRACTICAL TOOL</span>
        <h2 id="wwg-money-snapshot-title">Your monthly money snapshot</h2>
        <p>Enter approximate amounts in one currency of your choice. This quick calculation is temporary: the figures are not saved to browser storage. Include only what feels safe to enter on this device.</p>
        <div className="wwg-money-fields">
          {moneyFields.map((field) => <label key={field.key}>{field.label}<input type="number" min="0" max="1000000000000" step="any" inputMode="decimal" value={money[field.key]} onChange={(event) => setMoney((previous) => ({ ...previous, [field.key]: event.target.value }))} placeholder="0.00" /></label>)}
        </div>
        <div className="wwg-money-results" aria-live="polite">
          <div><span>Total income</span><strong>{moneyTotals.income.toLocaleString(undefined,{maximumFractionDigits:2})}</strong></div>
          <div><span>Essential costs and repayments</span><strong>{moneyTotals.expenses.toLocaleString(undefined,{maximumFractionDigits:2})}</strong></div>
          <div><span>{moneyTotals.remaining >= 0 ? "Amount remaining" : "Shortfall"}</span><strong>{Math.abs(moneyTotals.remaining).toLocaleString(undefined,{maximumFractionDigits:2})}</strong></div>
        </div>
        <p className="wwg-money-note">{!moneyTotals.hasInput ? "Enter figures to see a simple overview." : moneyTotals.remaining < 0 ? "Your listed commitments are higher than the income entered. This is information, not a personal failure. Review the figures and consider safe, qualified support if essential needs cannot be met." : "This is a simple overview, not a complete budget. Remember irregular costs, savings goals, taxes and other responsibilities that may not be listed."}</p>
        <button type="button" className="wow-primary" onClick={() => setMoney({ housing: "", food: "", utilities: "", transport: "", healthCare: "", educationCare: "", debt: "", other: "", income: "" })}>Clear figures</button>
      </section>
      <div className="wwg-relationship-progress"><div><strong>{completed.length} of {modules.length} modules completed</strong><span>{progress}% learning progress</span></div><div role="progressbar" aria-label="Completed financial empowerment modules" aria-valuemin={0} aria-valuemax={modules.length} aria-valuenow={completed.length}><span style={{width: progress + "%"}} /></div></div>
      <div className="wwg-relationship-layout">
        <nav className="wwg-relationship-nav" aria-label="Financial empowerment modules">
          {modules.map((module, index) => <button type="button" key={module.title} className={active === index ? "selected" : ""} aria-current={active === index ? "step" : undefined} onClick={() => setActive(index)}><span>{String(index + 1).padStart(2, "0")}</span>{module.title}{completed.includes(index) && <span className="wwg-relationship-complete" aria-label="Completed">✓</span>}</button>)}
        </nav>
        <article className="wow-card wwg-relationship-content">
          <span className="wow-kicker">MODULE {String(active + 1).padStart(2, "0")}</span>
          <h2>{current.title}</h2>
          <p>{current.summary}</p>
          {current.sections.map(([heading, body], index) => <section className="wwg-teaching-section" key={heading}><h3>{index + 1}. {heading}</h3><p>{body}</p></section>)}
          <div className="wwg-reflection">
            <h3>Reflect at your own pace</h3>
            <p>Answer only what you choose. You can skip a question and return later.</p>
            {storageWarning && <p role="alert" className="wwg-storage-warning">This browser could not save your latest change. Your text remains visible while this page is open. Copy it somewhere safe before leaving if you need to keep it.</p>}
            <ol>{current.prompts.map((prompt, index) => {
              const key = String(active) + "-" + String(index);
              return <li key={key}><label className="wwg-relationship-reflection-label" htmlFor={"wwg-finance-reflection-" + key}>{prompt}</label><textarea id={"wwg-finance-reflection-" + key} rows={3} maxLength={5000} value={answers[key] ?? ""} onChange={(event) => saveAnswer(key, event.target.value.slice(0, 5000))} placeholder="Write only what is safe and useful for you." /></li>;
            })}</ol>
            <p className="wwg-reflection-privacy">These reflections are stored in this browser on this device. They are not sent to an account or server. Browser storage is not encrypted. Do not record private financial credentials or identifying account details here.</p>
          </div>
          <div className="wwg-practice"><h3>Practical step</h3><p>{current.practice}</p><p>Adapt this exercise to your circumstances. You may postpone or skip it. If it requires a legal, tax, investment or other regulated decision, seek qualified local advice.</p></div>
          <div className="wwg-relationship-actions"><button type="button" className="wow-primary" onClick={toggleCompleted}>{completed.includes(active) ? "Mark module as not completed" : "Mark module as completed"}</button><button type="button" className="wow-primary" disabled={active === 0} onClick={() => setActive((value) => value - 1)}>Previous module</button><button type="button" className="wow-primary" disabled={active === modules.length - 1} onClick={() => setActive((value) => value + 1)}>Next module</button></div>
        </article>
      </div>
      <p className="wwg-signoff">Financial knowledge is a tool for informed choices—not a measure of your value.</p>
    </section>
  );
}
