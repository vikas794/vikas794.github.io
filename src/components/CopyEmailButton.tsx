import { useEffect, useRef, useState } from "react";
import { profile } from "../content/profile";
import { trackEvent } from "../lib/analytics";
import { Icon } from "./Icon";

type CopyStatus = "idle" | "copied" | "fallback";

export function CopyEmailButton() {
  const [status, setStatus] = useState<CopyStatus>("idle");
  const timeoutRef = useRef<number | undefined>(undefined);
  const textRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    return () => window.clearTimeout(timeoutRef.current);
  }, []);

  async function handleCopy() {
    let copied = false;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(profile.email);
        copied = true;
      }
    } catch {
      copied = false;
    }

    if (!copied && textRef.current) {
      const range = document.createRange();
      range.selectNodeContents(textRef.current);
      const selection = window.getSelection();
      selection?.removeAllRanges();
      selection?.addRange(range);
    }

    setStatus(copied ? "copied" : "fallback");
    trackEvent("email_copy", { copied });
    window.clearTimeout(timeoutRef.current);
    if (copied) {
      timeoutRef.current = window.setTimeout(() => setStatus("idle"), 2500);
    }
  }

  return (
    <div className="email-copy">
      <div className="email-copy-row">
        <a
          className="email-direct"
          href={`mailto:${profile.email}`}
          onClick={() => trackEvent("contact_channel_click", { channel: "email" })}
        >
          <Icon name="mail" size={18} />
          <span ref={textRef} className="email-address">
            {profile.email}
          </span>
        </a>
        <button
          type="button"
          className="btn btn-primary email-copy-btn"
          onClick={handleCopy}
          aria-label={`Copy email address ${profile.email}`}
        >
          <Icon name={status === "copied" ? "check" : "copy"} size={18} />
          <span>{status === "copied" ? "Copied!" : "Copy email"}</span>
        </button>
      </div>
      <p className="email-status" role="status" aria-live="polite">
        {status === "copied"
          ? "Copied! Email address copied to clipboard."
          : status === "fallback"
            ? "Clipboard unavailable — select the email above and copy it, or use the mailto link."
            : "One-click copy, or use the mailto link directly."}
      </p>
    </div>
  );
}
