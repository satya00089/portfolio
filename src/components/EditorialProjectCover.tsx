import type { Project } from "../types/portfolio";

/**
 * Editorial illustrations of each product's purpose, not simulated screenshots.
 * The project details retain the original product previews.
 */
export function EditorialProjectCover({ project }: { project: Project }) {
  if (project.id === "diagramwise") {
    return (
      <div className="ed-cover ed-cover-diagram" aria-hidden="true">
        <div className="ed-cover-copy">
          <span className="ed-cover-kicker">SYSTEM DESIGN / 01</span>
          <strong>Connect<br />the dots<span>.</span></strong>
          <small>Architecture · collaboration · clarity</small>
        </div>
        <svg className="ed-cover-art" viewBox="0 0 440 300" fill="none">
          <g stroke="currentColor" opacity=".14">
            <path d="M22 150H418M220 18V282" strokeDasharray="3 7" />
            <circle cx="220" cy="150" r="118" />
            <circle cx="220" cy="150" r="91" strokeDasharray="3 6" />
          </g>
          <g stroke="currentColor" strokeWidth="1.5" opacity=".8">
            <path d="M84 78H129Q145 78 145 94V136Q145 150 159 150H172M84 222H129Q145 222 145 206V164Q145 150 159 150" />
            <path d="M268 150H281Q295 150 295 136V94Q295 78 311 78H356M295 150V206Q295 222 311 222H356" />
            <path d="M220 104V49M220 196V251" strokeDasharray="4 5" />
          </g>
          <g className="ed-cover-node" stroke="currentColor" strokeWidth="1.5">
            <rect x="28" y="53" width="56" height="50" rx="5" />
            <rect x="28" y="197" width="56" height="50" rx="5" />
            <rect x="356" y="53" width="56" height="50" rx="5" />
            <rect x="356" y="197" width="56" height="50" rx="5" />
            <rect x="172" y="104" width="96" height="92" rx="10" />
          </g>
          <g stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
            <rect x="43" y="66" width="26" height="23" rx="3" /><path d="M43 73H69M50 78H62" />
            <rect x="43" y="211" width="26" height="20" rx="3" /><path d="M49 221L53 217M53 225L49 221M63 217L59 225" />
            <path d="M370 68H398V88H370ZM370 75H398M377 81H391" />
            <ellipse cx="384" cy="211" rx="12" ry="5" /><path d="M372 211V229C372 236 396 236 396 229V211M372 220C372 226 396 226 396 220" />
            <path d="M195 129H245M195 171H245M195 129V171M245 129V171" strokeDasharray="2 5" />
            <path d="M195 129L220 150L245 129M195 171L220 150L245 171" />
            <circle cx="195" cy="129" r="4" className="ed-cover-node" /><circle cx="245" cy="129" r="4" className="ed-cover-node" />
            <circle cx="195" cy="171" r="4" className="ed-cover-node" /><circle cx="245" cy="171" r="4" className="ed-cover-node" />
          </g>
          <g className="ed-cover-accent"><circle cx="220" cy="150" r="7" /><circle cx="220" cy="49" r="4" /><circle cx="220" cy="251" r="4" /></g>
          <g className="ed-cover-svg-label"><text x="56" y="119">CLIENT</text><text x="56" y="262">API</text><text x="384" y="119">SERVICE</text><text x="384" y="262">DATA</text><text x="220" y="214">SYSTEM</text></g>
        </svg>
        <span className="ed-cover-foot">01 — ARCHITECTURE STUDY</span>
      </div>
    );
  }
  if (project.id === "landing-zone-orchestrator") {
    return (
      <div className="ed-cover ed-cover-orchestrator" aria-hidden="true">
        <div className="ed-cover-copy">
          <span className="ed-cover-kicker">INFRASTRUCTURE / 02</span>
          <strong>From config<br />to cloud<span>.</span></strong>
        </div>
        <svg className="ed-cover-art" viewBox="0 0 400 205" fill="none">
          <g stroke="currentColor" opacity=".16"><path d="M20 177H380M200 14V191" strokeDasharray="3 6" /><path d="M302 24L378 68V156L302 200L226 156V68Z" /></g>
          <g stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
            <rect x="22" y="30" width="163" height="130" rx="6" className="ed-cover-node" /><path d="M22 52H185" opacity=".45" />
            <circle cx="33" cy="41" r="2" /><circle cx="41" cy="41" r="2" /><circle cx="49" cy="41" r="2" />
            <path d="M38 107L45 100M38 107L45 114M169 107L162 100M169 107L162 114" />
            <path d="M187 96H211M204 90L211 96L204 102" />
            <path d="M300 37L363 73L300 109L237 73Z" className="ed-cover-node" />
            <path d="M237 73V98L300 134L363 98V73M300 109V134" />
            <path d="M237 98V123L300 159L363 123V98M300 134V159" />
            <path d="M237 123V148L300 184L363 148V123M300 159V184" />
            <path d="M276 59L324 86M276 86L324 59" strokeDasharray="3 5" />
          </g>
          <g className="ed-cover-accent"><circle cx="300" cy="73" r="6" /><rect x="53" y="94" width="103" height="3" rx="1.5" /></g>
          <g className="ed-cover-code"><text x="35" y="75">resource "vpc" { "{" }</text><text x="53" y="109">network = input</text><text x="53" y="124">region = target</text><text x="35" y="143">{ "}" }</text></g>
          <g className="ed-cover-svg-label"><text x="102" y="177">TERRAFORM</text><text x="300" y="202">CLOUD STACK</text></g>
        </svg>
        <span className="ed-cover-foot">02 — PROVISIONING STUDY</span>
      </div>
    );
  }
  if (project.id === "learn-algo") {
    return (
      <div className="ed-cover ed-cover-algo" aria-hidden="true">
        <div className="ed-cover-copy">
          <span className="ed-cover-kicker">INTERACTIVE LEARNING / 03</span>
          <strong>Make logic<br />visible<span>.</span></strong>
        </div>
        <svg className="ed-cover-art" viewBox="0 0 400 205" fill="none">
          <g stroke="currentColor" opacity=".15"><path d="M20 42H380M20 80H380M20 118H380M20 156H380" strokeDasharray="3 5" /><path d="M20 177H380" /></g>
          {[61, 112, 86, 143, 105, 127, 165].map((height, index) => (
            <g key={index}>
              <rect x={28 + index * 51} y={177 - height} width="34" height={height} rx="3" className={index === 2 || index === 3 ? "ed-cover-bar-hot" : "ed-cover-bar"} />
              <text x={45 + index * 51} y="194" className="ed-cover-svg-label">{index + 1}</text>
            </g>
          ))}
          <g stroke="currentColor" strokeWidth="1.4" strokeLinecap="round">
            <path d="M147 75V45H198V22" strokeDasharray="4 5" />
            <path d="M147 25H198M153 19L147 25L153 31M192 19L198 25L192 31" />
          </g>
          <g className="ed-cover-code"><text x="218" y="29">COMPARE → SWAP</text></g>
        </svg>
        <span className="ed-cover-foot">03 — ALGORITHM STUDY</span>
      </div>
    );
  }
  return null;
}
