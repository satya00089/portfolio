import { ArrowLeft, ArrowUpRight, Moon, Sun } from "lucide-react";
import { Link } from "react-router-dom";
import ThemeProvider from "../components/ThemeProvider";
import { useTheme } from "../context/ThemeContext";
import { ScrollProgressBar } from "../components/shared/ScrollProgressBar";
import { Resume } from "../components/resume/Resume";
import { Footer } from "../components/shared/Footer";
import "../editorial.css";
import { nameParts, monogram } from "../config/site";
import { PORTFOLIO_INFO } from "../config/portfolioData";

function ResumeContent() {
  const { dark, toggle } = useTheme();
  return (
    <div className="ed-portfolio ed-resume-page">
      <ScrollProgressBar />
      <header className="ed-header ed-resume-header print:hidden">
        <Link to="/" className="ed-brand" aria-label="Back to portfolio">
          <span className="ed-monogram">{monogram}</span>
          <span>
            {nameParts[0]}
            {nameParts.length > 1 && <><br /><strong>{nameParts.slice(1).join(" ")}</strong></>}
          </span>
        </Link>
        <Link to="/" className="ed-text-link ed-resume-back">
          <ArrowLeft size={16} /> Portfolio
        </Link>
        <div className="ed-header-actions">
          <button
            type="button"
            className="ed-icon-button"
            aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}
            onClick={toggle}
          >
            {dark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          {PORTFOLIO_INFO.meta?.pdf && <a
            className="ed-pill ed-primary"
            href={PORTFOLIO_INFO.meta.pdf}
          >
            PDF <ArrowUpRight size={14} />
          </a>}
        </div>
      </header>
      <main className="ed-resume-content">
        <Resume />
      </main>
      <Footer />
    </div>
  );
}

export default function ResumePage() {
  return (
    <ThemeProvider>
      <ResumeContent />
    </ThemeProvider>
  );
}
