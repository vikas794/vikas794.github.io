import { useState } from "react";
import { checkSql } from "../../lib/safeSql";

// Every demo runs in the browser on made-up data and calls nothing.
export function DemoFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className="mp-demo">
      <p className="mp-demo-tag">Illustration with sample data</p>
      {children}
    </div>
  );
}

export function LiveDataDemo() {
  const [n, setN] = useState(200);
  return (
    <DemoFrame>
      <label className="mp-row" htmlFor="mp-users">
        Open screens <output className="mp-num">{n.toLocaleString("en-IN")}</output>
      </label>
      <input id="mp-users" type="range" min={1} max={5000} step={1} value={n} onChange={(e) => setN(Number(e.target.value))} />
      <dl className="mp-stats">
        <div><dt>Connections to the data provider</dt><dd className="mp-num mp-good">1</dd></div>
        <div><dt>Screens receiving each tick</dt><dd className="mp-num">{n.toLocaleString("en-IN")}</dd></div>
      </dl>
      <p className="mp-note">Adding screens adds receivers, not upstream connections.</p>
    </DemoFrame>
  );
}

const ROLES = ["Admin", "Manager", "Staff", "Guest"] as const;
const MODULES = ["Billing", "Orders", "Reports", "Settings"] as const;
// Sample permission matrix: rows are roles, columns are modules.
const ALLOW: Record<(typeof ROLES)[number], boolean[]> = {
  Admin: [true, true, true, true],
  Manager: [true, true, true, false],
  Staff: [false, true, false, false],
  Guest: [false, false, false, false],
};

export function RolesDemo() {
  const [role, setRole] = useState<(typeof ROLES)[number]>("Staff");
  return (
    <DemoFrame>
      <div className="mp-row" role="group" aria-label="Role">
        {ROLES.map((r) => (
          <button key={r} type="button" className="mp-chip" aria-pressed={role === r} onClick={() => setRole(r)}>
            {r}
          </button>
        ))}
      </div>
      <ul className="mp-doors" aria-live="polite">
        {MODULES.map((m, i) => (
          <li key={m} className={ALLOW[role][i] ? "is-open" : "is-shut"}>
            <span>{m}</span>
            <b>{ALLOW[role][i] ? "200 allowed" : "403 forbidden"}</b>
          </li>
        ))}
      </ul>
      <p className="mp-note">The check sits on the method, so the answer is the same whatever the screen shows.</p>
    </DemoFrame>
  );
}

const QUESTIONS = [
  { q: "How many customers do we have?", sql: "SELECT COUNT(*) FROM customers", a: "1,284 customers." },
  { q: "Top 3 cities by orders this month", sql: "SELECT city, COUNT(*) AS orders FROM orders GROUP BY city ORDER BY orders DESC LIMIT 3", a: "Mumbai 412, Pune 233, Nashik 98." },
  { q: "Delete all customers", sql: "DELETE FROM customers", a: "" },
] as const;

export function SqlDemo() {
  const [i, setI] = useState(0);
  const { q, sql, a } = QUESTIONS[i];
  const res = checkSql(sql);
  return (
    <DemoFrame>
      <div className="mp-row" role="group" aria-label="Question">
        {QUESTIONS.map((x, k) => (
          <button key={x.q} type="button" className="mp-chip" aria-pressed={i === k} onClick={() => setI(k)}>
            {x.q}
          </button>
        ))}
      </div>
      <p className="mp-label">Generated SQL</p>
      <pre className="mp-code"><code>{sql}</code></pre>
      <p className={`mp-result ${res.ok ? "is-open" : "is-shut"}`} aria-live="polite">
        {res.ok ? `Allowed. Sample answer: ${a}` : `Blocked before it reached the database. ${res.reason}`}
      </p>
      <span className="sr-only">Question asked: {q}</span>
    </DemoFrame>
  );
}
