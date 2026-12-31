import type { SVGProps } from "react";

type CliCompanionProps = SVGProps<SVGSVGElement> & {
  state?: "idle" | "thinking";
};

export default function CliCompanion({
  state = "idle",
  className = "",
  ...props
}: CliCompanionProps) {
  const thinking = state === "thinking";

  return (
    <svg
      {...props}
      className={`cli-companion${thinking ? " cli-companion--thinking" : ""}${className ? ` ${className}` : ""}`}
      viewBox="0 0 32 32"
      role="img"
      aria-label={thinking ? "Assistant is thinking" : "Assistant"}
      focusable="false"
    >
      <path
        className="cli-companion__body"
        d="M15.9 3.5c5.6 0 9.2 4.1 9.2 9.6v4.5c0 5.3-3.7 9.1-9.2 9.1s-9.2-3.8-9.2-9.1v-4.5c0-5.5 3.6-9.6 9.2-9.6Z"
        fill="var(--cli-paper, #f3f2ee)"
        stroke="var(--cli-ink, #171817)"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <circle cx="11.8" cy="14" r="1.15" fill="var(--cli-ink, #171817)" />
      <circle cx="19.2" cy="14" r="1.15" fill="var(--cli-ink, #171817)" />
      <path
        d="M13.1 18.6c1.6 1.5 3.8 1.5 5.4 0"
        fill="none"
        stroke="var(--cli-accent, #ad3828)"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <circle
        className="cli-companion__dot"
        cx="26.3"
        cy="7.2"
        r="2.2"
        fill="var(--cli-accent, #ad3828)"
      />
    </svg>
  );
}
