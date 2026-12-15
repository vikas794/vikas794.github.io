import { Link } from "react-router";
import { profile } from "../../content/profile";

const LINKS = [
  { to: "/projects/", label: "Work" },
  { to: "/experience/", label: "Experience" },
  { to: "/about/", label: "About" },
  { to: "/resume/", label: "Résumé" },
  { to: "/contact/", label: "Contact" },
];

export default function Footer() {
  return (
    <footer className="fm-footer">
      <div className="fm-wrap">
        <p className="fm-footer-name">{profile.name}</p>
        <p className="fm-footer-role">
          {profile.titleLong} · {profile.location}
        </p>
        <nav aria-label="Footer" className="fm-footer-nav">
          {LINKS.map((l) => (
            <Link key={l.to} to={l.to}>
              {l.label}
            </Link>
          ))}
        </nav>
        <p className="fm-footer-fine" suppressHydrationWarning>
          © {new Date().getFullYear()} {profile.name}
        </p>
      </div>
    </footer>
  );
}
