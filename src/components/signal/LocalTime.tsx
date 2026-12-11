import { useSyncExternalStore } from "react";
import { profile } from "../../content/profile";

const fmt = () =>
  new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Asia/Kolkata" }).format(new Date());

const everyTwentySeconds = (notify: () => void) => {
  const id = window.setInterval(notify, 20_000);
  return () => window.clearInterval(id);
};

// "Mumbai, India · 14:32 IST". The server snapshot is empty, so the
// prerendered page never carries a stale clock.
export default function LocalTime() {
  const time = useSyncExternalStore(everyTwentySeconds, fmt, () => "");
  return (
    <p className="local-time">
      {profile.location}
      {time && (
        <>
          <span aria-hidden="true"> · </span>
          <time className="tabular">{time} IST</time>
        </>
      )}
    </p>
  );
}
