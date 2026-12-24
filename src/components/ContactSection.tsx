import { useEffect, useRef, useState, type FormEvent } from "react";
import { profile } from "../content/profile";
import { trackEvent } from "../lib/analytics";
import {
  LIMITS,
  MIN_FILL_MS,
  REQUEST_TIMEOUT_MS,
  clean,
  rateLimitMessage,
  recordSend,
  validate,
  type ContactErrors,
  type ContactValues,
} from "../lib/contactForm";
import { Icon } from "./Icon";
import { SectionHeader } from "./SectionHeader";

const ENDPOINT = "https://formspree.io/f/xaeeqrjg";
const FIELDS: Array<{ name: keyof ContactValues; label: string; type: string; autoComplete: string }> = [
  { name: "name", label: "Name", type: "text", autoComplete: "name" },
  { name: "email", label: "Email", type: "email", autoComplete: "email" },
  { name: "message", label: "Message", type: "textarea", autoComplete: "off" },
];

// What the visitor does, then what happens: the empty half beside the form.
const STEPS = [
  { icon: "fileText", title: "Describe the role", note: "Company, stack, remote or on-site" },
  { icon: "mail", title: "Leave your email", note: "So the answer reaches you" },
  { icon: "message", title: "I reply", note: "To every message" },
] as const;

export function ContactSection({ level }: { level?: 1 | 2 }) {
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState("");
  const [fieldErrors, setFieldErrors] = useState<ContactErrors>({});
  const shownAt = useRef(0);

  useEffect(() => {
    shownAt.current = Date.now();
  }, []);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    const form = event.currentTarget;
    const data = new FormData(form);
    setError("");

    // Bots fill the hidden field or submit instantly: pretend it worked, send nothing.
    if (data.get("_gotcha") || Date.now() - shownAt.current < MIN_FILL_MS) {
      setStatus("sent");
      return;
    }

    const values = clean({
      name: String(data.get("name") ?? ""),
      email: String(data.get("email") ?? ""),
      message: String(data.get("message") ?? ""),
    });
    const invalid = validate(values);
    setFieldErrors(invalid);
    const firstInvalid = FIELDS.find((field) => invalid[field.name]);
    if (firstInvalid) {
      form.querySelector<HTMLElement>(`[name="${firstInvalid.name}"]`)?.focus();
      return;
    }

    const limited = rateLimitMessage();
    if (limited) {
      setError(limited);
      return;
    }

    setStatus("sending");
    try {
      const response = await fetch(ENDPOINT, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new URLSearchParams({ ...values }),
        signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
      });
      if (!response.ok) throw new Error(String(response.status));
      recordSend();
      trackEvent("contact_channel_click", { channel: "form" });
      setStatus("sent");
    } catch {
      setStatus("idle");
      setError("Your message could not be sent. Please email me directly.");
    }
  }

  return (
    <section id="message" className="section contact-form-section" aria-labelledby="message-title">
      <div className="container">
        <div>
          <SectionHeader id="message-title" level={level} title="Send me a message" lede="Hiring? Three fields, one minute." />
          <ol className="contact-steps">
            {STEPS.map((step) => (
              <li key={step.title}>
                <span className="contact-step-icon">
                  <Icon name={step.icon} size={22} />
                </span>
                <strong>{step.title}</strong>
                <span>{step.note}</span>
              </li>
            ))}
          </ol>
        </div>
        {status === "sent" ? (
          <p className="contact-form" role="status">
            Thank you, your message was sent. You can also write to{" "}
            <a className="text-link" href={`mailto:${profile.email}`}>
              {profile.email}
            </a>
            .
          </p>
        ) : (
          <form className="contact-form" action={ENDPOINT} method="POST" onSubmit={handleSubmit} noValidate>
            {FIELDS.map(({ name, label, type, autoComplete }) => {
              const props = {
                id: `contact-${name}`,
                name,
                autoComplete,
                required: true,
                maxLength: LIMITS[name].max,
                "aria-invalid": Boolean(fieldErrors[name]),
                "aria-describedby": fieldErrors[name] ? `contact-${name}-error` : undefined,
              };
              return (
                <div className="contact-field" key={name}>
                  <label htmlFor={props.id}>{label}</label>
                  {type === "textarea" ? <textarea rows={6} placeholder="Role, company, remote or on-site, and when to talk" {...props} /> : <input type={type} {...props} />}
                  {fieldErrors[name] ? (
                    <p className="contact-error" id={`contact-${name}-error`}>
                      {fieldErrors[name]}
                    </p>
                  ) : null}
                </div>
              );
            })}
            <input type="text" name="_gotcha" hidden tabIndex={-1} autoComplete="off" />
            <div className="contact-actions">
              <button type="submit" className="btn btn-primary">
                {status === "sending" ? "Sending…" : "Send message"}
              </button>
              <a className="text-link" href={`mailto:${profile.email}`}>
                {profile.email}
              </a>
            </div>
            <p className="contact-error" role="alert">
              {error}
            </p>
          </form>
        )}
      </div>
    </section>
  );
}
