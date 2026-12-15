import { Download, Mail } from "lucide-react";
import { profile } from "../../content/profile";
import { RESUME_PDF } from "./Header";

// Phones only: résumé and email are one thumb-tap away on every screen.
export default function BottomBar() {
  return (
    <div className="fm-bottombar" role="region" aria-label="Quick contact">
      <a href={RESUME_PDF} download className="fm-btn fm-btn-ghost">
        <Download size={18} aria-hidden="true" />
        Résumé
      </a>
      <a href={`mailto:${profile.email}`} className="fm-btn fm-btn-primary">
        <Mail size={18} aria-hidden="true" />
        Email
      </a>
    </div>
  );
}
