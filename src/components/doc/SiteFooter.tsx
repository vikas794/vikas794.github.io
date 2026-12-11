import { profile } from "../../content/profile";

// The closing frame: the name set as wide as the page, then the small print.
// Navigation lives in the header and the closing section, so no link list here.
export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-wrap">
        <p className="footer-mark" aria-hidden="true">
          Vikas Jaiswal
        </p>
        <div className="footer-base">
          <p suppressHydrationWarning>© {new Date().getFullYear()} {profile.name}</p>
          <p>{profile.titleLong} · {profile.location}</p>
        </div>
      </div>
    </footer>
  );
}
