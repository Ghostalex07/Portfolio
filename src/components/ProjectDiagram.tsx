import type { DiagramKind } from "../content/types";

const line = "#3a372f";
const block = "#191917";
const text = "#b3ada2";
const strong = "#f2eee6";
const accent = "#e8a33d";

function CpuDiagram() {
  return (
    <svg
      viewBox="0 0 320 200"
      data-diagram="cpu8"
      aria-hidden="true"
      focusable="false"
      className="block h-auto w-full"
    >
      <rect width="320" height="200" fill="#141412" />
      <g stroke={line} strokeWidth="1" fill="none">
        <path d="M58 48h38M58 152h38M224 48h38M224 152h38M78 68v64M242 68v64" />
        <path d="M108 100h42M170 100h42" strokeDasharray="4 4" />
        <path d="M135 100l8-5v10z" fill={line} stroke="none" />
      </g>
      <g fill={block} stroke="#4a453a">
        <rect x="18" y="38" width="40" height="24" rx="4" />
        <rect x="18" y="138" width="40" height="24" rx="4" />
        <rect x="96" y="82" width="74" height="36" rx="5" />
        <rect x="212" y="82" width="74" height="36" rx="5" />
      </g>
      <g fill={text} fontFamily="Geist Mono, monospace" fontSize="9">
        <text x="38" y="54" textAnchor="middle">PC</text>
        <text x="38" y="154" textAnchor="middle">IR</text>
        <text x="133" y="104" textAnchor="middle" fill={strong}>ALU</text>
        <text x="249" y="104" textAnchor="middle" fill={strong}>RAM</text>
        <text x="61" y="26" textAnchor="middle">0x1A</text>
        <text x="259" y="26" textAnchor="middle">ADD</text>
        <text x="61" y="186" textAnchor="middle">R1</text>
        <text x="259" y="186" textAnchor="middle">0x2F</text>
      </g>
      <g stroke={accent} strokeWidth="1.5" fill="none">
        <path d="M170 100h42" />
        <path d="M206 100l-6-4v8z" fill={accent} stroke="none" />
      </g>
    </svg>
  );
}

function PhishingDiagram() {
  const variants = [
    { x: 52, y: 178, label: "mibanco-login.es", score: "0.94" },
    { x: 160, y: 188, label: "mibancoo.es", score: "0.88" },
    { x: 268, y: 178, label: "rnibanco.es", score: "0.81" },
  ];

  return (
    <svg
      viewBox="0 0 320 200"
      data-diagram="phishing"
      aria-hidden="true"
      focusable="false"
      className="block h-auto w-full"
    >
      <rect width="320" height="200" fill="#141412" />
      <g stroke={line} strokeWidth="1">
        <path d="M160 86v42M160 128L64 164M160 128l96 36" />
        <path d="M160 62v14" />
      </g>
      <circle cx="160" cy="46" r="4" fill={accent} />
      <text x="160" y="28" textAnchor="middle" fill={text} fontFamily="Geist Mono, monospace" fontSize="9">
        CT logs
      </text>
      <rect x="112" y="82" width="96" height="32" rx="6" fill={block} stroke={accent} />
      <text x="160" y="102" textAnchor="middle" fill={strong} fontFamily="Geist Mono, monospace" fontSize="11">
        mibanco.es
      </text>
      {variants.map((item) => (
        <g key={item.label}>
          <rect x={item.x - 48} y={item.y - 20} width="96" height="28" rx="5" fill={block} stroke="#4a453a" />
          <text
            x={item.x}
            y={item.y - 7}
            textAnchor="middle"
            fill={text}
            fontFamily="Geist Mono, monospace"
            fontSize="8.5"
          >
            {item.label}
          </text>
          <text
            x={item.x}
            y={item.y - 26}
            textAnchor="middle"
            fill={accent}
            fontFamily="Geist Mono, monospace"
            fontSize="8"
          >
            {item.score}
          </text>
        </g>
      ))}
    </svg>
  );
}

function YouMuDowDiagram() {
  const rows = [
    { label: "track-one.mp3", pct: 100, width: 124 },
    { label: "video-02.mp4", pct: 64, width: 80 },
    { label: "track-three.mp3", pct: 18, width: 24 },
  ];

  return (
    <svg
      viewBox="0 0 320 200"
      data-diagram="youmudow"
      aria-hidden="true"
      focusable="false"
      className="block h-auto w-full"
    >
      <rect width="320" height="200" fill="#141412" />
      <rect x="24" y="24" width="272" height="152" rx="8" fill={block} stroke="#3a372f" />
      <path d="M24 46h272" stroke="#3a372f" />
      <g fill="#5f5a4f">
        <circle cx="40" cy="35" r="3" />
        <circle cx="50" cy="35" r="3" />
        <circle cx="60" cy="35" r="3" />
      </g>
      <text x="72" y="38" fill={text} fontFamily="Geist Mono, monospace" fontSize="9">
        YouMuDow
      </text>
      <g fontFamily="Geist Mono, monospace" fontSize="9">
        {rows.map((row, index) => {
          const y = 74 + index * 30;
          return (
            <g key={row.label}>
              <text x="42" y={y} fill={text}>
                {String(index + 1).padStart(2, "0")}
              </text>
              <text x="68" y={y} fill={strong}>
                {row.label}
              </text>
              <rect x="68" y={y + 8} width="148" height="3" rx="1.5" fill="#2b2a27" />
              <rect x="68" y={y + 8} width={row.width} height="3" rx="1.5" fill={accent} />
              <text x="228" y={y} fill={text}>
                {row.pct}%
              </text>
            </g>
          );
        })}
      </g>
      <rect x="246" y="132" width="34" height="18" rx="4" fill="none" stroke={accent} />
      <text x="263" y="145" textAnchor="middle" fill={accent} fontFamily="Geist Mono, monospace" fontSize="8">
        CLI
      </text>
      <text x="42" y="154" fill={text} fontFamily="Geist Mono, monospace" fontSize="8">
        3 downloads · queue
      </text>
    </svg>
  );
}

export function ProjectDiagram({ kind }: { kind: DiagramKind }) {
  if (kind === "cpu8") return <CpuDiagram />;
  if (kind === "phishing") return <PhishingDiagram />;
  return <YouMuDowDiagram />;
}
