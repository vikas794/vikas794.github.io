// Illustration of a read-only allow-list check. The real one is richer; this
// shows the idea: one SELECT, nothing that writes or changes structure.
const FORBIDDEN = /\b(insert|update|delete|drop|alter|truncate|create|grant|revoke|merge|call|exec|replace)\b/i;

export function checkSql(sql: string): { ok: true } | { ok: false; reason: string } {
  const s = sql.trim().replace(/;\s*$/, "");
  if (!/^select\b/i.test(s)) return { ok: false, reason: "Only SELECT statements are allowed." };
  if (s.includes(";")) return { ok: false, reason: "Only one statement is allowed." };
  const bad = s.match(FORBIDDEN);
  if (bad) return { ok: false, reason: `"${bad[1].toUpperCase()}" is not allowed.` };
  return { ok: true };
}
