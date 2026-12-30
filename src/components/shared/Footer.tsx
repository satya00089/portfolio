import React from "react";
import { PORTFOLIO_INFO } from "../../config/portfolioData";
import { portfolioIcon } from "../../lib/portfolioIcons";

export const Footer: React.FC = () => {
  const { name, contact } = PORTFOLIO_INFO.personal;
  return (
    <footer className="story-portfolio-footer text-sm text-[var(--muted)] border-t border-[var(--border)] py-6">
      <div className="footer-inner max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 px-6">
        <div>
          Thoughtfully made by{" "}
          <span className="font-medium text-[var(--text)]">{name}</span>
        </div>
        <div className="flex items-center gap-4">
          {contact?.socials?.map(social => {
            const Icon = portfolioIcon(social.icon);
            return (
              <a key={social.label} href={social.url} target="_blank" rel="noopener noreferrer" aria-label={social.label}
                className="hover:text-[var(--text)] transition-colors">
                {Icon ? <Icon size={20} /> : social.label}
              </a>
            );
          })}
        </div>
      </div>
    </footer>
  );
};
