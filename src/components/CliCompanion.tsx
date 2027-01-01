import type { SVGProps } from "react";

type CliCompanionProps = SVGProps<SVGSVGElement> & {
  state?: "idle" | "thinking";
  decorative?: boolean;
};

export default function CliCompanion({
  state = "idle",
  decorative = false,
  className = "",
  ...props
}: CliCompanionProps) {
  const thinking = state === "thinking";

  return (
    <svg
      {...props}
      className={`cli-companion${thinking ? " cli-companion--thinking" : ""}${className ? ` ${className}` : ""}`}
      viewBox="0 0 32 32"
      role={decorative ? "presentation" : "img"}
      aria-hidden={decorative || undefined}
      aria-label={decorative ? undefined : thinking ? "Assistant is thinking" : "Assistant"}
      focusable="false"
    >
      <path
        className="cli-companion__blob"
        d="M16.3 3.2c2.5-.1 4.1 1.5 5.7 3.1 2.6.5 4.7 2.2 4.3 4.8 1.4 2 1.5 4.5-.3 6.2.4 2.7-1.2 4.8-3.8 5.1-1.4 2.4-3.7 3.4-6.1 2.5-2.1 1.8-4.9 1.1-6.2-.7-2.8-.3-4.4-2.5-3.9-5.2-1.8-1.8-1.7-4.6.1-6.4-.5-2.6 1.2-4.5 3.7-4.7 1.2-2.4 3.7-3.5 6.5-2.8Z"
        fill="var(--cli-accent, #ad3828)"
      />
      <ellipse
        className="cli-companion__eye"
        cx="12.1"
        cy="14.3"
        rx="1.35"
        ry="1.65"
        fill="var(--cli-ink, #171817)"
      />
      <ellipse
        className="cli-companion__eye"
        cx="19.5"
        cy="13.9"
        rx="1.35"
        ry="1.65"
        fill="var(--cli-ink, #171817)"
      />
    </svg>
  );
}
