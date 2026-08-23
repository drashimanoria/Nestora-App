"use client";

// Animated SVG icons for complaint categories
export function PlumbingIcon({ active }: { active?: boolean }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className="w-10 h-10">
      <circle cx="24" cy="24" r="22" fill="currentColor" opacity={active ? 0.12 : 0.06} />
      <rect x="16" y="18" width="16" height="6" rx="2" fill="currentColor" opacity={active ? 0.9 : 0.5} />
      <rect x="26" y="18" width="6" height="14" rx="2" fill="currentColor" opacity={active ? 0.9 : 0.5} />
      <circle cx="29" cy="36" r="1.5" fill="currentColor" opacity={active ? 0.7 : 0.3}>
        {active && <animate attributeName="cy" values="36;40;36" dur="1.5s" repeatCount="indefinite" />}
        {active && <animate attributeName="opacity" values="0.7;0.2;0.7" dur="1.5s" repeatCount="indefinite" />}
      </circle>
      <circle cx="25" cy="38" r="1" fill="currentColor" opacity={active ? 0.5 : 0.2}>
        {active && <animate attributeName="cy" values="38;41;38" dur="1.8s" repeatCount="indefinite" />}
        {active && <animate attributeName="opacity" values="0.5;0.1;0.5" dur="1.8s" repeatCount="indefinite" />}
      </circle>
      <rect x="12" y="20" width="6" height="2" rx="1" fill="currentColor" opacity={active ? 0.7 : 0.3} transform="rotate(-30 15 21)" />
    </svg>
  );
}

export function ElectricalIcon({ active }: { active?: boolean }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className="w-10 h-10">
      <circle cx="24" cy="24" r="22" fill="currentColor" opacity={active ? 0.12 : 0.06} />
      <path d="M26 10L18 24h6l-2 14 10-16h-6l2-12z" fill="currentColor" opacity={active ? 0.9 : 0.5}>
        {active && <animate attributeName="opacity" values="0.9;0.4;0.9" dur="0.8s" repeatCount="indefinite" />}
      </path>
      {active && (
        <>
          <line x1="30" y1="12" x2="33" y2="10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.6">
            <animate attributeName="opacity" values="0.6;0;0.6" dur="1.2s" repeatCount="indefinite" />
          </line>
          <line x1="34" y1="18" x2="37" y2="17" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.4">
            <animate attributeName="opacity" values="0.4;0;0.4" dur="1s" repeatCount="indefinite" />
          </line>
        </>
      )}
    </svg>
  );
}

export function WaterSupplyIcon({ active }: { active?: boolean }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className="w-10 h-10">
      <circle cx="24" cy="24" r="22" fill="currentColor" opacity={active ? 0.12 : 0.06} />
      <path d="M24 12c-5 7-9 11-9 16a9 9 0 0018 0c0-5-4-9-9-16z" fill="currentColor" opacity={active ? 0.8 : 0.4}>
        {active && <animate attributeName="opacity" values="0.8;0.5;0.8" dur="2s" repeatCount="indefinite" />}
      </path>
      <path d="M16 30c2-2 4-2 6 0s4 2 6 0s4-2 6 0" stroke="currentColor" strokeWidth="1.5" fill="none" opacity={active ? 0.5 : 0.2}>
        {active && <animate attributeName="d" values="M16 30c2-2 4-2 6 0s4 2 6 0s4-2 6 0;M16 31c2-2 4-2 6 0s4 2 6 0s4-2 6 0;M16 30c2-2 4-2 6 0s4 2 6 0s4-2 6 0" dur="2s" repeatCount="indefinite" />}
      </path>
    </svg>
  );
}

export function ElevatorIcon({ active }: { active?: boolean }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className="w-10 h-10">
      <circle cx="24" cy="24" r="22" fill="currentColor" opacity={active ? 0.12 : 0.06} />
      <rect x="18" y="10" width="12" height="28" rx="2" stroke="currentColor" strokeWidth="2" fill="none" opacity={active ? 0.8 : 0.4} />
      <line x1="24" y1="10" x2="24" y2="38" stroke="currentColor" strokeWidth="1" opacity={active ? 0.4 : 0.2} />
      <path d="M21 20l3-3 3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" fill="none" opacity={active ? 0.7 : 0.3}>
        {active && <animate attributeName="opacity" values="0.7;0.2;0.7" dur="1.5s" repeatCount="indefinite" />}
        {active && <animateTransform attributeName="transform" type="translate" values="0,0;0,-2;0,0" dur="1.5s" repeatCount="indefinite" />}
      </path>
      <path d="M21 28l3 3 3-3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" fill="none" opacity={active ? 0.5 : 0.2}>
        {active && <animate attributeName="opacity" values="0.5;0.1;0.5" dur="1.5s" repeatCount="indefinite" begin="0.75s" />}
      </path>
    </svg>
  );
}

export function CleaningIcon({ active }: { active?: boolean }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className="w-10 h-10">
      <circle cx="24" cy="24" r="22" fill="currentColor" opacity={active ? 0.12 : 0.06} />
      <line x1="20" y1="14" x2="30" y2="34" stroke="currentColor" strokeWidth="2" strokeLinecap="round" opacity={active ? 0.7 : 0.4} />
      <path d="M28 32l4 4-8 2 4-6z" fill="currentColor" opacity={active ? 0.8 : 0.4}>
        {active && <animateTransform attributeName="transform" type="rotate" values="0 30 36;-8 30 36;0 30 36" dur="0.6s" repeatCount="indefinite" />}
      </path>
      {active && (
        <>
          <circle cx="16" cy="20" r="1" fill="currentColor" opacity="0.5">
            <animate attributeName="opacity" values="0.5;0;0.5" dur="1s" repeatCount="indefinite" />
          </circle>
          <circle cx="14" cy="26" r="0.8" fill="currentColor" opacity="0.3">
            <animate attributeName="opacity" values="0.3;0;0.3" dur="1.3s" repeatCount="indefinite" />
          </circle>
        </>
      )}
    </svg>
  );
}

export function SecurityIcon({ active }: { active?: boolean }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className="w-10 h-10">
      <circle cx="24" cy="24" r="22" fill="currentColor" opacity={active ? 0.12 : 0.06} />
      <path d="M24 10l-10 4v8c0 8 4.5 14 10 16 5.5-2 10-8 10-16v-8l-10-4z" stroke="currentColor" strokeWidth="2" fill="currentColor" opacity={active ? 0.2 : 0.1} />
      <path d="M19 24l3 3 7-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" opacity={active ? 0.8 : 0.4} />
      {active && (
        <circle cx="24" cy="24" r="18" stroke="currentColor" strokeWidth="1" fill="none" opacity="0.3">
          <animate attributeName="r" values="18;22;18" dur="2s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0.3;0;0.3" dur="2s" repeatCount="indefinite" />
        </circle>
      )}
    </svg>
  );
}

export function ParkingIcon({ active }: { active?: boolean }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className="w-10 h-10">
      <circle cx="24" cy="24" r="22" fill="currentColor" opacity={active ? 0.12 : 0.06} />
      <path d="M20 14h6c4 0 6 2 6 5s-2 5-6 5h-6v10" stroke="currentColor" strokeWidth="3" strokeLinecap="round" fill="none" opacity={active ? 0.8 : 0.4} />
      {active && (
        <path d="M12 34c1-2 3-3 5-3h14c2 0 4 1 5 3" stroke="currentColor" strokeWidth="1.5" fill="none" opacity="0.3">
          <animate attributeName="opacity" values="0.3;0.1;0.3" dur="2s" repeatCount="indefinite" />
        </path>
      )}
    </svg>
  );
}

// ===== NEW CATEGORIES =====

export function PestControlIcon({ active }: { active?: boolean }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className="w-10 h-10">
      <circle cx="24" cy="24" r="22" fill="currentColor" opacity={active ? 0.12 : 0.06} />
      {/* Bug body */}
      <ellipse cx="24" cy="26" rx="6" ry="8" fill="currentColor" opacity={active ? 0.7 : 0.35} />
      {/* Bug head */}
      <circle cx="24" cy="16" r="4" fill="currentColor" opacity={active ? 0.8 : 0.4} />
      {/* Antennae */}
      <path d="M21 14c-3-4-5-6-6-8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" fill="none" opacity={active ? 0.6 : 0.3}>
        {active && <animate attributeName="d" values="M21 14c-3-4-5-6-6-8;M21 14c-4-3-6-5-8-6;M21 14c-3-4-5-6-6-8" dur="1.5s" repeatCount="indefinite" />}
      </path>
      <path d="M27 14c3-4 5-6 6-8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" fill="none" opacity={active ? 0.6 : 0.3}>
        {active && <animate attributeName="d" values="M27 14c3-4 5-6 6-8;M27 14c4-3 6-5 8-6;M27 14c3-4 5-6 6-8" dur="1.5s" repeatCount="indefinite" />}
      </path>
      {/* Legs — left */}
      <line x1="18" y1="22" x2="13" y2="20" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity={active ? 0.6 : 0.3}>
        {active && <animate attributeName="x2" values="13;12;13" dur="0.8s" repeatCount="indefinite" />}
      </line>
      <line x1="18" y1="26" x2="12" y2="26" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity={active ? 0.6 : 0.3}>
        {active && <animate attributeName="x2" values="12;11;12" dur="0.9s" repeatCount="indefinite" />}
      </line>
      <line x1="18" y1="30" x2="13" y2="32" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity={active ? 0.6 : 0.3}>
        {active && <animate attributeName="x2" values="13;12;13" dur="0.7s" repeatCount="indefinite" />}
      </line>
      {/* Legs — right */}
      <line x1="30" y1="22" x2="35" y2="20" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity={active ? 0.6 : 0.3}>
        {active && <animate attributeName="x2" values="35;36;35" dur="0.8s" repeatCount="indefinite" />}
      </line>
      <line x1="30" y1="26" x2="36" y2="26" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity={active ? 0.6 : 0.3}>
        {active && <animate attributeName="x2" values="36;37;36" dur="0.9s" repeatCount="indefinite" />}
      </line>
      <line x1="30" y1="30" x2="35" y2="32" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity={active ? 0.6 : 0.3}>
        {active && <animate attributeName="x2" values="35;36;35" dur="0.7s" repeatCount="indefinite" />}
      </line>
      {/* Eyes */}
      <circle cx="22.5" cy="15.5" r="1" fill="currentColor" opacity={active ? 0.9 : 0.5} />
      <circle cx="25.5" cy="15.5" r="1" fill="currentColor" opacity={active ? 0.9 : 0.5} />
    </svg>
  );
}

export function NeighbourIcon({ active }: { active?: boolean }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className="w-10 h-10">
      <circle cx="24" cy="24" r="22" fill="currentColor" opacity={active ? 0.12 : 0.06} />
      {/* Person 1 (left) */}
      <circle cx="17" cy="18" r="3.5" fill="currentColor" opacity={active ? 0.7 : 0.35} />
      <path d="M12 34c0-4 2-7 5-8s5-1 5 0v4" fill="currentColor" opacity={active ? 0.6 : 0.3} />
      {/* Person 2 (right) */}
      <circle cx="31" cy="18" r="3.5" fill="currentColor" opacity={active ? 0.7 : 0.35} />
      <path d="M36 34c0-4-2-7-5-8s-5-1-5 0v4" fill="currentColor" opacity={active ? 0.6 : 0.3} />
      {/* Noise/sound waves between them */}
      <path d="M22 22c0.5-1 1.5-1.5 2-1.5s1.5 0.5 2 1.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" fill="none" opacity={active ? 0.7 : 0.3}>
        {active && <animate attributeName="opacity" values="0.7;0.2;0.7" dur="1s" repeatCount="indefinite" />}
      </path>
      <path d="M21 26c1-1.5 2-2 3-2s2 0.5 3 2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" fill="none" opacity={active ? 0.5 : 0.2}>
        {active && <animate attributeName="opacity" values="0.5;0.1;0.5" dur="1.2s" repeatCount="indefinite" begin="0.3s" />}
      </path>
      {/* Wall divider */}
      <line x1="24" y1="28" x2="24" y2="38" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeDasharray="2 2" opacity={active ? 0.4 : 0.2} />
      {/* Exclamation */}
      {active && (
        <g opacity="0.7">
          <line x1="24" y1="10" x2="24" y2="13" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <animate attributeName="opacity" values="0.7;0.3;0.7" dur="0.8s" repeatCount="indefinite" />
          </line>
          <circle cx="24" cy="15" r="1" fill="currentColor">
            <animate attributeName="opacity" values="0.7;0.3;0.7" dur="0.8s" repeatCount="indefinite" />
          </circle>
        </g>
      )}
    </svg>
  );
}

export function CommonAreaIcon({ active }: { active?: boolean }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className="w-10 h-10">
      <circle cx="24" cy="24" r="22" fill="currentColor" opacity={active ? 0.12 : 0.06} />
      {/* Building */}
      <rect x="14" y="16" width="20" height="20" rx="2" fill="currentColor" opacity={active ? 0.5 : 0.25} />
      {/* Windows */}
      <rect x="17" y="19" width="4" height="4" rx="0.5" fill="currentColor" opacity={active ? 0.8 : 0.4} />
      <rect x="27" y="19" width="4" height="4" rx="0.5" fill="currentColor" opacity={active ? 0.8 : 0.4} />
      <rect x="17" y="26" width="4" height="4" rx="0.5" fill="currentColor" opacity={active ? 0.8 : 0.4} />
      <rect x="27" y="26" width="4" height="4" rx="0.5" fill="currentColor" opacity={active ? 0.8 : 0.4} />
      {/* Door */}
      <rect x="21" y="30" width="6" height="6" rx="1" fill="currentColor" opacity={active ? 0.9 : 0.45} />
      {/* Tree on right */}
      <circle cx="38" cy="28" r="4" fill="currentColor" opacity={active ? 0.4 : 0.2}>
        {active && <animate attributeName="r" values="4;4.3;4" dur="3s" repeatCount="indefinite" />}
      </circle>
      <rect x="37" y="31" width="2" height="5" rx="0.5" fill="currentColor" opacity={active ? 0.3 : 0.15} />
      {/* Flower/plant on left */}
      <circle cx="10" cy="32" r="2" fill="currentColor" opacity={active ? 0.5 : 0.25}>
        {active && <animate attributeName="r" values="2;2.3;2" dur="2.5s" repeatCount="indefinite" />}
      </circle>
      <rect x="9.5" y="33" width="1" height="3" rx="0.5" fill="currentColor" opacity={active ? 0.3 : 0.15} />
    </svg>
  );
}

export function StructuralIcon({ active }: { active?: boolean }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className="w-10 h-10">
      <circle cx="24" cy="24" r="22" fill="currentColor" opacity={active ? 0.12 : 0.06} />
      {/* Wall block */}
      <rect x="12" y="14" width="24" height="18" rx="2" stroke="currentColor" strokeWidth="2" fill="currentColor" opacity={active ? 0.15 : 0.08} />
      {/* Brick lines */}
      <line x1="12" y1="20" x2="36" y2="20" stroke="currentColor" strokeWidth="1" opacity={active ? 0.4 : 0.2} />
      <line x1="12" y1="26" x2="36" y2="26" stroke="currentColor" strokeWidth="1" opacity={active ? 0.4 : 0.2} />
      <line x1="20" y1="14" x2="20" y2="20" stroke="currentColor" strokeWidth="1" opacity={active ? 0.3 : 0.15} />
      <line x1="28" y1="14" x2="28" y2="20" stroke="currentColor" strokeWidth="1" opacity={active ? 0.3 : 0.15} />
      <line x1="16" y1="20" x2="16" y2="26" stroke="currentColor" strokeWidth="1" opacity={active ? 0.3 : 0.15} />
      <line x1="24" y1="20" x2="24" y2="26" stroke="currentColor" strokeWidth="1" opacity={active ? 0.3 : 0.15} />
      <line x1="32" y1="20" x2="32" y2="26" stroke="currentColor" strokeWidth="1" opacity={active ? 0.3 : 0.15} />
      <line x1="20" y1="26" x2="20" y2="32" stroke="currentColor" strokeWidth="1" opacity={active ? 0.3 : 0.15} />
      <line x1="28" y1="26" x2="28" y2="32" stroke="currentColor" strokeWidth="1" opacity={active ? 0.3 : 0.15} />
      {/* Crack */}
      <path d="M22 14l2 4-2 3 2 4-1 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" fill="none" opacity={active ? 0.7 : 0.35}>
        {active && <animate attributeName="opacity" values="0.7;0.4;0.7" dur="2s" repeatCount="indefinite" />}
      </path>
      {/* Roof triangle */}
      <path d="M10 14L24 6l14 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" fill="none" opacity={active ? 0.6 : 0.3} />
    </svg>
  );
}

export function FireSafetyIcon({ active }: { active?: boolean }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className="w-10 h-10">
      <circle cx="24" cy="24" r="22" fill="currentColor" opacity={active ? 0.12 : 0.06} />
      {/* Fire extinguisher body */}
      <rect x="20" y="18" width="8" height="18" rx="3" fill="currentColor" opacity={active ? 0.6 : 0.3} />
      {/* Top nozzle */}
      <rect x="22" y="14" width="4" height="4" rx="1" fill="currentColor" opacity={active ? 0.8 : 0.4} />
      <rect x="26" y="14" width="4" height="2" rx="1" fill="currentColor" opacity={active ? 0.7 : 0.35} />
      {/* Handle */}
      <path d="M18 16c-2 0-3 1-3 3v2c0 1 1 2 2 2h3" stroke="currentColor" strokeWidth="1.5" fill="none" opacity={active ? 0.6 : 0.3} />
      {/* Pressure gauge */}
      <circle cx="24" cy="22" r="2" fill="currentColor" opacity={active ? 0.9 : 0.45} />
      {/* Flame when active */}
      {active && (
        <g>
          <path d="M24 8c-2 3-3 5-3 7 0 2 1.5 3 3 3s3-1 3-3c0-2-1-4-3-7z" fill="currentColor" opacity="0.6">
            <animate attributeName="d" values="M24 8c-2 3-3 5-3 7 0 2 1.5 3 3 3s3-1 3-3c0-2-1-4-3-7z;M24 7c-2.5 3.5-3.5 5.5-3.5 7.5 0 2 2 3.5 3.5 3.5s3.5-1.5 3.5-3.5c0-2-1-4-3.5-7.5z;M24 8c-2 3-3 5-3 7 0 2 1.5 3 3 3s3-1 3-3c0-2-1-4-3-7z" dur="1.5s" repeatCount="indefinite" />
            <animate attributeName="opacity" values="0.6;0.3;0.6" dur="1s" repeatCount="indefinite" />
          </path>
          <path d="M24 11c-1 2-1.5 3-1.5 4 0 1 0.7 1.5 1.5 1.5s1.5-0.5 1.5-1.5c0-1-0.5-2-1.5-4z" fill="currentColor" opacity="0.9">
            <animate attributeName="opacity" values="0.9;0.5;0.9" dur="0.8s" repeatCount="indefinite" />
          </path>
        </g>
      )}
    </svg>
  );
}

export function OtherIcon({ active }: { active?: boolean }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className="w-10 h-10">
      <circle cx="24" cy="24" r="22" fill="currentColor" opacity={active ? 0.12 : 0.06} />
      <circle cx="16" cy="24" r="2.5" fill="currentColor" opacity={active ? 0.8 : 0.4}>
        {active && <animate attributeName="r" values="2.5;3;2.5" dur="1.5s" repeatCount="indefinite" />}
      </circle>
      <circle cx="24" cy="24" r="2.5" fill="currentColor" opacity={active ? 0.8 : 0.4}>
        {active && <animate attributeName="r" values="2.5;3;2.5" dur="1.5s" repeatCount="indefinite" begin="0.3s" />}
      </circle>
      <circle cx="32" cy="24" r="2.5" fill="currentColor" opacity={active ? 0.8 : 0.4}>
        {active && <animate attributeName="r" values="2.5;3;2.5" dur="1.5s" repeatCount="indefinite" begin="0.6s" />}
      </circle>
    </svg>
  );
}

export const CATEGORY_ICONS: Record<string, React.FC<{ active?: boolean }>> = {
  PLUMBING: PlumbingIcon,
  ELECTRICAL: ElectricalIcon,
  WATER_SUPPLY: WaterSupplyIcon,
  ELEVATOR: ElevatorIcon,
  CLEANING: CleaningIcon,
  SECURITY: SecurityIcon,
  PARKING: ParkingIcon,
  PEST_CONTROL: PestControlIcon,
  NEIGHBOUR: NeighbourIcon,
  COMMON_AREA: CommonAreaIcon,
  STRUCTURAL: StructuralIcon,
  FIRE_SAFETY: FireSafetyIcon,
  OTHER: OtherIcon,
};
