import { profile } from "../content/profile";
import { trackEvent } from "../lib/analytics";
import type { RouteId } from "../lib/seo";
import { CopyEmailButton } from "./CopyEmailButton";
import { Icon } from "./Icon";
import type { IconName } from "../content/types";

interface ChannelLink {
  label: string;
  value: string;
  href: string;
  icon: IconName;
  channel: string;
  external: boolean;
}

const CHANNELS: ChannelLink[] = [
  {
    label: "WhatsApp / Phone",
    value: profile.phone,
    href: profile.whatsapp,
    icon: "whatsapp",
    channel: "whatsapp",
    external: true,
  },
  {
    label: "LinkedIn",
    value: profile.linkedinDisplay,
    href: profile.linkedin,
    icon: "linkedin",
    channel: "linkedin",
    external: true,
  },
  {
    label: "GitHub",
    value: profile.githubDisplay,
    href: profile.github,
    icon: "github",
    channel: "github",
    external: true,
  },
  {
    label: "X",
    value: profile.xDisplay,
    href: profile.x,
    icon: "x",
    channel: "x",
    external: true,
  },
  {
    label: "Telegram",
    value: profile.telegramDisplay,
    href: profile.telegram,
    icon: "telegram",
    channel: "telegram",
    external: true,
  },
];

export function Footer({ route }: { route: RouteId }) {
  return (
    <footer className="conversion" id="contact" aria-labelledby="contact-title">
      <div className="container conversion-inner">
        <div className="conversion-top">
          {route === "home" || route === "contact" ? (
            <h2 id="contact-title" className="conversion-short">
              Or reach me directly
            </h2>
          ) : (
          <div className="conversion-copy">
            <h2 id="contact-title">
              Available for Java Backend Roles{" "}
              <span className="conversion-sub">(Remote, hybrid or on-site, Mumbai)</span>
            </h2>
            <p className="conversion-lede">
              {profile.replyNote} Tell me what you are building and where the backend hurts.
            </p>
          </div>
          )}
          <CopyEmailButton />
        </div>

        <ul className="channel-grid" aria-label="Contact channels">
          {CHANNELS.map((channel) => (
            <li key={channel.channel}>
              <a
                className="channel-card"
                href={channel.href}
                target={channel.external ? "_blank" : undefined}
                rel={channel.external ? "noopener noreferrer" : undefined}
                onClick={() => trackEvent("contact_channel_click", { channel: channel.channel })}
              >
                <span className="channel-icon" aria-hidden="true">
                  <Icon name={channel.icon} size={18} />
                </span>
                <span className="channel-text">
                  <span className="channel-label">{channel.label}</span>
                  <span className="channel-value">{channel.value}</span>
                </span>
                {channel.external ? (
                  <>
                    <Icon name="arrowUpRight" size={16} className="channel-arrow" />
                    <span className="sr-only">(opens in a new tab)</span>
                  </>
                ) : null}
              </a>
            </li>
          ))}
          <li>
            <a
              className="channel-card channel-card-pdf"
              href={profile.resumePath}
              download={profile.resumeFilename}
              onClick={() => trackEvent("resume_pdf_download", { location: "conversion_anchor" })}
            >
              <span className="channel-icon" aria-hidden="true">
                <Icon name="download" size={18} />
              </span>
              <span className="channel-text">
                <span className="channel-label">Download Résumé PDF</span>
                <span className="channel-value">{profile.resumeFilename}</span>
              </span>
              <Icon name="download" size={16} className="channel-arrow" />
            </a>
          </li>
        </ul>

        <div className="footer-bottom">
          <p>
            © 2026 {profile.name}, {profile.role}, Mumbai
          </p>
          <p className="footer-links">
            <a href="/">Home</a>
            <a href="/resume/">Résumé</a>
            <a href="/code-architecture/">Code &amp; Architecture</a>
            {route === "home" ? (
              <>
                    <a href="#hero">Back to top</a>
              </>
            ) : null}
          </p>
        </div>
      </div>
    </footer>
  );
}
