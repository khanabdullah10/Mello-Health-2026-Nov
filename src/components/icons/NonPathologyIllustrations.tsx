import React from "react";
import type { NonPathologyIconKey } from "@/data/directoryServicesData";

interface IllustrationProps {
  kind: NonPathologyIconKey;
  className?: string;
}

/**
 * Custom clinical vector illustrations tailored for each Non-Pathology diagnostic
 * modality, rendered cleanly in Mello Health's forest-teal & mint palette.
 */
export function NonPathologyIllustration({
  kind,
  className = "w-full h-full",
}: IllustrationProps) {
  return (
    <svg
      viewBox="0 0 280 140"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      {/* Subtle Clinical Blueprint Grid Backdrop */}
      <g opacity="0.16" stroke="#044340" strokeWidth="0.75">
        <line x1="0" y1="35" x2="280" y2="35" />
        <line x1="0" y1="70" x2="280" y2="70" />
        <line x1="0" y1="105" x2="280" y2="105" />
        <line x1="70" y1="0" x2="70" y2="140" />
        <line x1="140" y1="0" x2="140" y2="140" />
        <line x1="210" y1="0" x2="210" y2="140" />
      </g>

      {kind === "sonography" && (
        <g>
          {/* Ultrasound Monitor Sector + Acoustic Probe */}
          <rect
            x="56"
            y="24"
            width="168"
            height="92"
            rx="14"
            fill="#044340"
          />
          <rect
            x="66"
            y="34"
            width="116"
            height="72"
            rx="8"
            fill="#022927"
          />
          <path
            d="M124 44 L86 94 A62 62 0 0 0 162 94 Z"
            fill="#5cae1f"
            fillOpacity="0.22"
            stroke="#9ce069"
            strokeWidth="1.5"
          />
          <path
            d="M104 72 Q124 84 144 72"
            stroke="#9ce069"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M96 84 Q124 98 152 84"
            stroke="#9ce069"
            strokeWidth="1.8"
            strokeLinecap="round"
            opacity="0.7"
          />
          {/* Transducer Probe Handle */}
          <rect x="193" y="42" width="18" height="36" rx="7" fill="#9ce069" />
          <path
            d="M190 74 C190 83 214 83 214 74 L211 82 C207 88 197 88 193 82 Z"
            fill="#ffffff"
          />
          <circle cx="202" cy="54" r="2.5" fill="#044340" />
        </g>
      )}

      {kind === "echo" && (
        <g>
          {/* 2D ECHO Color-Doppler Heart */}
          <rect x="58" y="20" width="164" height="100" rx="16" fill="#044340" />
          <path
            d="M140 97 C140 97 104 75 104 54 C104 42 114 35 125 35 C132 35 137 39 140 44 C143 39 148 35 155 35 C166 35 176 42 176 54 C176 75 140 97 140 97 Z"
            fill="#0a5652"
            stroke="#9ce069"
            strokeWidth="2.2"
          />
          <path
            d="M140 30 L114 88 A44 44 0 0 0 166 88 Z"
            fill="#9ce069"
            fillOpacity="0.18"
            stroke="#9ce069"
            strokeDasharray="3 3"
            strokeWidth="1.2"
          />
          <path
            d="M116 62 H127 L133 49 L139 71 L145 56 L151 62 H164"
            stroke="#ffffff"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      )}

      {kind === "xray" && (
        <g>
          {/* Digital Lightbox Radiograph */}
          <rect x="82" y="16" width="116" height="108" rx="12" fill="#044340" />
          <rect x="92" y="26" width="96" height="88" rx="7" fill="#022927" />
          <line x1="140" y1="34" x2="140" y2="104" stroke="#9ce069" strokeWidth="3.5" strokeLinecap="round" />
          {[44, 56, 68, 80, 92].map((y, idx) => (
            <React.Fragment key={y}>
              <path
                d={`M136 ${y} Q${115 - idx * 2} ${y - 2} ${108 + idx} ${y + 7}`}
                stroke="#ffffff"
                strokeWidth="2.4"
                strokeLinecap="round"
                opacity="0.88"
              />
              <path
                d={`M144 ${y} Q${165 + idx * 2} ${y - 2} ${172 - idx} ${y + 7}`}
                stroke="#ffffff"
                strokeWidth="2.4"
                strokeLinecap="round"
                opacity="0.88"
              />
            </React.Fragment>
          ))}
          <line x1="94" y1="62" x2="186" y2="62" stroke="#9ce069" strokeWidth="1.2" opacity="0.6" />
        </g>
      )}

      {kind === "ecg" && (
        <g>
          {/* 12-Lead Cardiac ECG Monitor */}
          <rect x="44" y="22" width="192" height="96" rx="14" fill="#044340" />
          <rect x="54" y="32" width="172" height="76" rx="8" fill="#022927" />
          <path
            d="M62 72 H88 L95 62 L102 72 H112 L118 42 L125 95 L132 56 L138 72 H158 L164 62 L171 72 H182 L188 45 L194 90 L201 60 L207 72 H218"
            stroke="#9ce069"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="218" cy="72" r="4" fill="#ffffff" />
          <circle cx="218" cy="72" r="7" stroke="#9ce069" strokeWidth="1.5" opacity="0.6" />
        </g>
      )}

      {kind === "bmd" && (
        <g>
          {/* DEXA Spine / Bone Density Frame */}
          <rect x="64" y="20" width="152" height="100" rx="14" fill="#044340" />
          <rect x="74" y="30" width="76" height="80" rx="8" fill="#022927" />
          {[38, 55, 72, 89].map((y) => (
            <rect
              key={y}
              x="98"
              y={y}
              width="28"
              height="12"
              rx="4"
              fill="#ffffff"
              fillOpacity="0.9"
            />
          ))}
          <line x1="80" y1="68" x2="144" y2="68" stroke="#9ce069" strokeWidth="2" />
          {/* T-Score Metric Bars */}
          <rect x="162" y="42" width="40" height="8" rx="4" fill="#9ce069" />
          <rect x="162" y="60" width="32" height="8" rx="4" fill="#5cae1f" />
          <rect x="162" y="78" width="22" height="8" rx="4" fill="#ffffff" fillOpacity="0.55" />
        </g>
      )}

      {kind === "mammography" && (
        <g>
          {/* Dual Digital Breast Screening Panels */}
          <rect x="62" y="20" width="156" height="100" rx="14" fill="#044340" />
          <rect x="74" y="32" width="58" height="76" rx="8" fill="#022927" />
          <rect x="148" y="32" width="58" height="76" rx="8" fill="#022927" />
          <path
            d="M74 44 C106 44 114 96 74 96"
            fill="#9ce069"
            fillOpacity="0.28"
            stroke="#9ce069"
            strokeWidth="2.2"
          />
          <path
            d="M206 44 C174 44 166 96 206 96"
            fill="#9ce069"
            fillOpacity="0.28"
            stroke="#9ce069"
            strokeWidth="2.2"
          />
          <circle cx="94" cy="68" r="5" fill="#ffffff" fillOpacity="0.85" />
          <circle cx="186" cy="68" r="5" fill="#ffffff" fillOpacity="0.85" />
        </g>
      )}

      {kind === "mri" && (
        <g>
          {/* High-Field Wide-Bore MRI Gantry */}
          <ellipse cx="140" cy="64" rx="46" ry="44" fill="#044340" />
          <ellipse cx="140" cy="64" rx="28" ry="27" fill="#edf6ef" stroke="#9ce069" strokeWidth="3" />
          <ellipse cx="140" cy="64" rx="18" ry="17" fill="#022927" />
          {/* Sliding Exam Couch */}
          <path d="M106 84 L174 84 L196 112 L84 112 Z" fill="#5cae1f" />
          <rect x="112" y="76" width="56" height="8" rx="4" fill="#ffffff" />
          {/* Magnetic Field Arcs */}
          <path d="M84 48 A58 58 0 0 1 84 80" stroke="#044340" strokeWidth="2" strokeDasharray="3 3" />
          <path d="M196 48 A58 58 0 0 0 196 80" stroke="#044340" strokeWidth="2" strokeDasharray="3 3" />
        </g>
      )}

      {kind === "ct" && (
        <g>
          {/* Multi-Slice CT Scanner Ring & Helical Beam */}
          <rect x="86" y="18" width="108" height="92" rx="34" fill="#044340" />
          <circle cx="140" cy="62" r="28" fill="#022927" stroke="#9ce069" strokeWidth="2.5" />
          <line x1="115" y1="62" x2="165" y2="62" stroke="#9ce069" strokeWidth="1.5" strokeDasharray="4 3" />
          <line x1="140" y1="36" x2="140" y2="88" stroke="#5cae1f" strokeWidth="1.5" opacity="0.85" />
          <circle cx="140" cy="62" r="9" fill="#9ce069" fillOpacity="0.4" stroke="#ffffff" strokeWidth="1.8" />
          <rect x="108" y="96" width="64" height="18" rx="6" fill="#0a5652" />
          <rect x="116" y="88" width="48" height="8" rx="4" fill="#ffffff" />
        </g>
      )}

      {kind === "nuclear" && (
        <g>
          {/* Molecular Gamma-Camera & Tracer Orbits */}
          <circle cx="140" cy="70" r="40" fill="#044340" />
          <ellipse
            cx="140"
            cy="70"
            rx="54"
            ry="20"
            transform="rotate(-24 140 70)"
            stroke="#5cae1f"
            strokeWidth="2"
          />
          <ellipse
            cx="140"
            cy="70"
            rx="54"
            ry="20"
            transform="rotate(24 140 70)"
            stroke="#9ce069"
            strokeWidth="2"
          />
          <circle cx="140" cy="70" r="13" fill="#9ce069" />
          <circle cx="140" cy="70" r="6" fill="#044340" />
          <circle cx="94" cy="52" r="5" fill="#ffffff" stroke="#044340" strokeWidth="2" />
          <circle cx="186" cy="88" r="5" fill="#ffffff" stroke="#044340" strokeWidth="2" />
        </g>
      )}

      {kind === "uroflowmetry" && (
        <g>
          {/* Urodynamic Flow-Rate Bell Curve */}
          <rect x="52" y="20" width="176" height="100" rx="14" fill="#044340" />
          <rect x="62" y="30" width="156" height="80" rx="8" fill="#022927" />
          <path
            d="M74 96 C96 96 106 44 132 44 C158 44 168 84 206 96"
            stroke="#9ce069"
            strokeWidth="3"
            strokeLinecap="round"
            fill="#5cae1f"
            fillOpacity="0.22"
          />
          <line x1="72" y1="96" x2="208" y2="96" stroke="#ffffff" strokeOpacity="0.35" strokeWidth="1.5" />
          <line x1="132" y1="40" x2="132" y2="96" stroke="#ffffff" strokeDasharray="3 3" strokeWidth="1.2" opacity="0.7" />
          <circle cx="132" cy="44" r="4.5" fill="#ffffff" />
        </g>
      )}

      {kind === "tmt" && (
        <g>
          {/* Cardiac Stress Treadmill + Live Trace */}
          <rect x="50" y="20" width="180" height="100" rx="14" fill="#044340" />
          {/* Inclined Treadmill Deck */}
          <path d="M74 94 L172 78 L178 88 L80 104 Z" fill="#9ce069" />
          <path d="M164 82 L176 46 L194 46" stroke="#ffffff" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
          {/* Mini Stress ECG Window */}
          <rect x="70" y="34" width="84" height="32" rx="6" fill="#022927" stroke="#5cae1f" strokeWidth="1" />
          <path
            d="M76 52 H88 L93 40 L98 60 L103 46 L108 52 H122 L127 40 L132 60 L137 46 L142 52 H148"
            stroke="#9ce069"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      )}
    </svg>
  );
}
