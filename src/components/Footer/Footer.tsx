import React from "react";
import "./Footer.css";

interface FooterSocialItem {
  name: string;
  url?: string;
  icon: React.ReactNode;
}

const GitHubFooterIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 2C6.48 2 2 6.59 2 12.25c0 4.53 2.87 8.37 6.84 9.73.5.09.68-.22.68-.49 0-.24-.01-.89-.01-1.74-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.89 1.57 2.34 1.12 2.91.85.09-.66.35-1.12.63-1.38-2.22-.26-4.56-1.14-4.56-5.08 0-1.12.39-2.04 1.03-2.76-.1-.26-.45-1.31.1-2.73 0 0 .84-.27 2.75 1.05A9.38 9.38 0 0 1 12 6.84c.85 0 1.71.12 2.51.35 1.91-1.32 2.75-1.05 2.75-1.05.55 1.42.2 2.47.1 2.73.64.72 1.03 1.64 1.03 2.76 0 3.95-2.34 4.82-4.57 5.07.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.82 0 .27.18.59.69.49A10.26 10.26 0 0 0 22 12.25C22 6.59 17.52 2 12 2Z" />
  </svg>
);

const LinkedInFooterIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5A1.96 1.96 0 0 0 3.3 5.46c0 1.08.87 1.96 1.95 1.96a1.96 1.96 0 0 0 1.95-1.96A1.96 1.96 0 0 0 5.25 3.5ZM20.44 13.02c0-3.04-1.62-4.46-3.79-4.46-1.75 0-2.53.98-2.97 1.67V8.5h-3.38c.04.97 0 11 0 11h3.38v-6.14c0-.33.02-.66.12-.89.26-.66.86-1.34 1.86-1.34 1.31 0 1.84 1.01 1.84 2.49v5.88h3.38v-6.48h-.44Z" />
  </svg>
);

const YouTubeFooterIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M21.58 7.19a2.75 2.75 0 0 0-1.94-1.95C17.93 4.78 12 4.78 12 4.78s-5.93 0-7.64.46A2.75 2.75 0 0 0 2.42 7.2 28.9 28.9 0 0 0 1.96 12a28.9 28.9 0 0 0 .46 4.81 2.75 2.75 0 0 0 1.94 1.95c1.71.46 7.64.46 7.64.46s5.93 0 7.64-.46a2.75 2.75 0 0 0 1.94-1.95A28.9 28.9 0 0 0 22.04 12a28.9 28.9 0 0 0-.46-4.81ZM9.98 15.04V8.96L15.22 12l-5.24 3.04Z" />
  </svg>
);

// Strictly GitHub, LinkedIn, and YouTube only (Telegram, Facebook, Instagram live in Contact)
const footerSocials: FooterSocialItem[] = [
  {
    name: "GitHub",
    url: "https://github.com/Lelisa19",
    icon: <GitHubFooterIcon />,
  },
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/in/lelisa-temesgen-2498a53b5/",
    icon: <LinkedInFooterIcon />,
  },
  {
    name: "YouTube",
    // URL not present in existing project; rendered unlinked without inventing a channel URL
    icon: <YouTubeFooterIcon />,
  },
];

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="footer-shell">
        <div className="footer-socials" aria-label="Footer Social Links">
          {footerSocials.map((social) =>
            social.url ? (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-social-btn"
                aria-label={social.name}
                title={social.name}
              >
                {social.icon}
              </a>
            ) : (
              <span
                key={social.name}
                className="footer-social-btn is-unlinked"
                aria-label={`${social.name} link not added yet`}
                title={`${social.name} URL not added yet`}
              >
                {social.icon}
              </span>
            )
          )}
        </div>

        <p className="footer-copyright">
          &copy; {currentYear} Lelisa. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
