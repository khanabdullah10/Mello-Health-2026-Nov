import React from "react";
import type { BodySystemIconKey } from "@/data/vitalBodySystemsData";

interface IconProps {
  kind: BodySystemIconKey;
  className?: string;
}

/**
 * Dimensional 3D-shaded porcelain & rose-coral organ icons rendered inside
 * Vital Body Systems circular cards.
 */
export function BodySystemIcon({ kind, className = "w-12 h-12" }: IconProps) {
  const idPrefix = `bs_${kind}`;

  return (
    <svg
      viewBox="7 7 50 50"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <radialGradient id={`${idPrefix}_pearl`} cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="65%" stopColor="#f3eeec" />
          <stop offset="100%" stopColor="#ddd2cf" />
        </radialGradient>
        <linearGradient id={`${idPrefix}_coral`} x1="15%" y1="15%" x2="85%" y2="85%">
          <stop offset="0%" stopColor="#e29587" />
          <stop offset="55%" stopColor="#cf6f61" />
          <stop offset="100%" stopColor="#a94a3d" />
        </linearGradient>
        <linearGradient id={`${idPrefix}_mint`} x1="15%" y1="15%" x2="85%" y2="85%">
          <stop offset="0%" stopColor="#9ce069" />
          <stop offset="100%" stopColor="#044340" />
        </linearGradient>
      </defs>

      {kind === "blood" && (
        <g>
          <path
            d="M31 11 C31 11 17 28 17 38 C17 45.7 23.3 52 31 52 C38.7 52 45 45.7 45 38 C45 28 31 11 31 11 Z"
            fill={`url(#${idPrefix}_pearl)`}
            stroke="#d8ceca"
            strokeWidth="0.7"
          />
          <path
            d="M23 39 C23 44 26.5 47 30.5 47"
            stroke={`url(#${idPrefix}_coral)`}
            strokeWidth="3"
            strokeLinecap="round"
          />
          <circle cx="48" cy="44" r="4" fill={`url(#${idPrefix}_pearl)`} />
          <circle cx="52" cy="49" r="2.2" fill={`url(#${idPrefix}_coral)`} opacity="0.75" />
        </g>
      )}

      {kind === "heart" && (
        <g>
          <rect x="27" y="13" width="6" height="10" rx="2.5" fill={`url(#${idPrefix}_coral)`} />
          <rect x="34" y="16" width="5" height="9" rx="2" fill={`url(#${idPrefix}_pearl)`} />
          <path
            d="M32 51 C21 44 17 33 20 25 C22 20 27 19 31 22 C35 19 41 20 44 26 C46 34 41 45 32 51 Z"
            fill={`url(#${idPrefix}_pearl)`}
            stroke="#d6cbc8"
            strokeWidth="0.8"
          />
          <path
            d="M32 23 C30 28 31 35 28 42 M33 31 C36 33 38 36 38 40"
            stroke={`url(#${idPrefix}_coral)`}
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </g>
      )}

      {kind === "kidney" && (
        <g>
          <path
            d="M24 20 C16 20 13 28 15 36 C16.5 42 22 45 25 41 C27 38 25 34 25 32 C25 30 27 27 26 23 C25.5 21 25 20 24 20 Z"
            fill={`url(#${idPrefix}_pearl)`}
            stroke="#d8ceca"
            strokeWidth="0.7"
          />
          <path
            d="M40 20 C48 20 51 28 49 36 C47.5 42 42 45 39 41 C37 38 39 34 39 32 C39 30 37 27 38 23 C38.5 21 39 20 40 20 Z"
            fill={`url(#${idPrefix}_pearl)`}
            stroke="#d8ceca"
            strokeWidth="0.7"
          />
          <path
            d="M26 33 L29 48 M38 33 L35 48"
            stroke={`url(#${idPrefix}_coral)`}
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </g>
      )}

      {kind === "liver" && (
        <g>
          <path
            d="M14 29 C14 22 26 19 38 21 C46 22.5 51 24.5 51 28 C51 31 44 34 36 36 C30 37.5 23 43 17 41 C13.5 39.5 14 34 14 29 Z"
            fill={`url(#${idPrefix}_pearl)`}
            stroke="#d8ceca"
            strokeWidth="0.8"
          />
          <path d="M35 21 L34 35" stroke={`url(#${idPrefix}_coral)`} strokeWidth="2" strokeLinecap="round" />
        </g>
      )}

      {kind === "thyroid" && (
        <g>
          <rect x="29" y="13" width="6" height="38" rx="3" fill={`url(#${idPrefix}_coral)`} opacity="0.65" />
          {[18, 22, 26, 30, 34, 38, 42, 46].map((y) => (
            <line key={y} x1="29.5" y1={y} x2="34.5" y2={y} stroke="#ffffff" strokeWidth="1" opacity="0.75" />
          ))}
          <path
            d="M31 28 C25 22 19 25 20 33 C20.5 39 25 40 29 36 C30.5 34.5 33.5 34.5 35 36 C39 40 43.5 39 44 33 C45 25 39 22 33 28 Z"
            fill={`url(#${idPrefix}_pearl)`}
            stroke="#d6cbc8"
            strokeWidth="0.7"
          />
        </g>
      )}

      {kind === "hormonal" && (
        <g>
          <polygon
            points="25,29 30,26 35,29 35,35 30,38 25,35"
            stroke={`url(#${idPrefix}_coral)`}
            strokeWidth="2.8"
            strokeLinejoin="round"
            fill="none"
          />
          <polygon
            points="35,29 40,26 45,29 45,35 40,38 35,35"
            stroke={`url(#${idPrefix}_pearl)`}
            strokeWidth="3"
            strokeLinejoin="round"
            fill="#f7f3f2"
          />
          <line x1="25" y1="35" x2="18" y2="39" stroke={`url(#${idPrefix}_coral)`} strokeWidth="2.5" strokeLinecap="round" />
          <line x1="45" y1="29" x2="49" y2="23" stroke={`url(#${idPrefix}_coral)`} strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="17" cy="40" r="3" fill={`url(#${idPrefix}_coral)`} />
          <circle cx="50" cy="21" r="2.8" fill={`url(#${idPrefix}_coral)`} opacity="0.7" />
        </g>
      )}

      {kind === "nutrition" && (
        <g>
          <circle cx="29" cy="25" r="7.5" fill={`url(#${idPrefix}_coral)`} />
          <path d="M29 17.5 C30 15 32 14.5 33 15" stroke="#044340" strokeWidth="1.6" strokeLinecap="round" />
          <ellipse cx="40" cy="24" rx="4" ry="7" transform="rotate(14 40 24)" fill="#d67f6f" />
          <path
            d="M17 31 H47 C47 41 40 47 32 47 C24 47 17 41 17 31 Z"
            fill={`url(#${idPrefix}_pearl)`}
            stroke="#d8ceca"
            strokeWidth="0.8"
          />
        </g>
      )}

      {kind === "bone" && (
        <g transform="rotate(-35 32 32)">
          <rect x="20" y="28" width="24" height="8" rx="3" fill={`url(#${idPrefix}_pearl)`} />
          <circle cx="18.5" cy="28" r="4.8" fill={`url(#${idPrefix}_pearl)`} />
          <circle cx="18.5" cy="36" r="4.8" fill={`url(#${idPrefix}_pearl)`} />
          <circle cx="45.5" cy="28" r="4.8" fill={`url(#${idPrefix}_coral)`} opacity="0.85" />
          <circle cx="45.5" cy="36" r="4.8" fill={`url(#${idPrefix}_coral)`} opacity="0.85" />
          <line x1="25" y1="32" x2="41" y2="32" stroke={`url(#${idPrefix}_coral)`} strokeWidth="2.2" strokeLinecap="round" />
        </g>
      )}

      {kind === "immunity" && (
        <g>
          <path
            d="M32 34 V49 M32 34 L21 20 M32 34 L43 20"
            stroke={`url(#${idPrefix}_pearl)`}
            strokeWidth="5.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M32 34 V49 M32 34 L21 20 M32 34 L43 20"
            stroke="#d4c9c6"
            strokeWidth="1"
            strokeLinecap="round"
          />
          <circle cx="21" cy="32" r="3.4" fill={`url(#${idPrefix}_coral)`} />
          <circle cx="43" cy="32" r="3.4" fill={`url(#${idPrefix}_coral)`} />
          <circle cx="32" cy="18" r="3" fill={`url(#${idPrefix}_coral)`} opacity="0.75" />
        </g>
      )}

      {kind === "aerobic" && (
        <g>
          <path d="M32 14 V26 M32 26 L24 31 M32 26 L40 31" stroke={`url(#${idPrefix}_coral)`} strokeWidth="2.6" strokeLinecap="round" />
          <path
            d="M28 21 C20 22 14 31 15 41 C15.5 46 21 48 27 45 C28.5 44 29 38 29 31 Z"
            fill={`url(#${idPrefix}_pearl)`}
            stroke="#d8ceca"
            strokeWidth="0.8"
          />
          <path
            d="M36 21 C44 22 50 31 49 41 C48.5 46 43 48 37 45 C35.5 44 35 38 35 31 Z"
            fill={`url(#${idPrefix}_pearl)`}
            stroke="#d8ceca"
            strokeWidth="0.8"
          />
        </g>
      )}

      {kind === "genetics" && (
        <g transform="rotate(24 32 32)">
          <path
            d="M25 14 C25 22 39 24 39 32 C39 40 25 42 25 50"
            stroke={`url(#${idPrefix}_coral)`}
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          <path
            d="M39 14 C39 22 25 24 25 32 C25 40 39 42 39 50"
            stroke={`url(#${idPrefix}_pearl)`}
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          {[19, 25, 32, 39, 45].map((y) => (
            <line key={y} x1="27" y1={y} x2="37" y2={y} stroke="#cfc4c1" strokeWidth="1.8" strokeLinecap="round" />
          ))}
        </g>
      )}

      {kind === "gut" && (
        <g>
          <path
            d="M32 14 V19 C32 23 41 24 41 30 C41 36 24 34 22 39 C20 44 25 48 34 48 C40 48 44 45 44 41 C44 37 36 39 31 39 C26 39 24 43 27 47"
            stroke={`url(#${idPrefix}_pearl)`}
            strokeWidth="6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M32 14 V19 C32 23 41 24 41 30 C41 36 24 34 22 39"
            stroke={`url(#${idPrefix}_coral)`}
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </g>
      )}
    </svg>
  );
}
