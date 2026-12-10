/* Simple line icons drawn for this demo (20px, 1.6 stroke). */
type P = { size?: number };
const base = (size = 20) => ({
  width: size,
  height: size,
  viewBox: "0 0 20 20",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
});

export const NewChat = ({ size }: P) => (
  <svg {...base(size)}>
    <path d="M9 3.5H5.5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h9a2 2 0 0 0 2-2V11" />
    <path d="M14.6 2.9a1.6 1.6 0 0 1 2.3 2.3L10.5 11.6 7.8 12.2l.6-2.7 6.2-6.6Z" />
  </svg>
);
export const Search = ({ size }: P) => (
  <svg {...base(size)}>
    <circle cx="9" cy="9" r="5.5" />
    <path d="m13 13 4 4" />
  </svg>
);
export const Library = ({ size }: P) => (
  <svg {...base(size)}>
    <rect x="3" y="3.5" width="14" height="13" rx="2.5" />
    <path d="m3.5 13.5 3.8-3.6a1.2 1.2 0 0 1 1.7 0l4.5 4.6M12 11l1.1-1.1a1.2 1.2 0 0 1 1.7 0l1.7 1.7" />
    <circle cx="12.5" cy="7.3" r="1.2" />
  </svg>
);
export const Grid = ({ size }: P) => (
  <svg {...base(size)}>
    <rect x="3" y="3" width="5.5" height="5.5" rx="1.5" />
    <rect x="11.5" y="3" width="5.5" height="5.5" rx="1.5" />
    <rect x="3" y="11.5" width="5.5" height="5.5" rx="1.5" />
    <rect x="11.5" y="11.5" width="5.5" height="5.5" rx="1.5" />
  </svg>
);
export const Folder = ({ size }: P) => (
  <svg {...base(size)}>
    <path d="M2.8 6a2 2 0 0 1 2-2h3l1.7 1.8h5.7a2 2 0 0 1 2 2v6.4a2 2 0 0 1-2 2H4.8a2 2 0 0 1-2-2V6Z" />
  </svg>
);
export const SidebarToggle = ({ size }: P) => (
  <svg {...base(size)}>
    <rect x="2.8" y="3.5" width="14.4" height="13" rx="2.5" />
    <path d="M8 3.8v12.4" />
  </svg>
);
export const ChevronDown = ({ size = 16 }: P) => (
  <svg {...base(size)} viewBox="0 0 20 20">
    <path d="m5.5 8 4.5 4.5L14.5 8" />
  </svg>
);
export const Share = ({ size }: P) => (
  <svg {...base(size)}>
    <path d="M10 12.5V3M6.5 6.2 10 2.8l3.5 3.4" />
    <path d="M6 9H5a1.5 1.5 0 0 0-1.5 1.5v5A1.5 1.5 0 0 0 5 17h10a1.5 1.5 0 0 0 1.5-1.5v-5A1.5 1.5 0 0 0 15 9h-1" />
  </svg>
);
export const More = ({ size }: P) => (
  <svg {...base(size)}>
    <circle cx="4.5" cy="10" r=".6" fill="currentColor" />
    <circle cx="10" cy="10" r=".6" fill="currentColor" />
    <circle cx="15.5" cy="10" r=".6" fill="currentColor" />
  </svg>
);
export const Plus = ({ size }: P) => (
  <svg {...base(size)}>
    <path d="M10 4v12M4 10h12" />
  </svg>
);
export const Mic = ({ size }: P) => (
  <svg {...base(size)}>
    <rect x="7.3" y="2.8" width="5.4" height="9" rx="2.7" />
    <path d="M4.8 9.5a5.2 5.2 0 0 0 10.4 0M10 14.8v2.4" />
  </svg>
);
export const Voice = ({ size }: P) => (
  <svg {...base(size)}>
    <path d="M4 8.5v3M7.3 6v8M10.7 4v12M14 6.5v7M17 9v2" />
  </svg>
);
export const ArrowUp = ({ size }: P) => (
  <svg {...base(size)} strokeWidth={2}>
    <path d="M10 16V4M5 9l5-5 5 5" />
  </svg>
);
export const Stop = ({ size }: P) => (
  <svg width={size ?? 20} height={size ?? 20} viewBox="0 0 20 20">
    <rect x="6" y="6" width="8" height="8" rx="1.5" fill="currentColor" />
  </svg>
);
export const Copy = ({ size = 18 }: P) => (
  <svg {...base(size)}>
    <rect x="6.5" y="6.5" width="10" height="10" rx="2" />
    <path d="M13.5 6.5V5a1.5 1.5 0 0 0-1.5-1.5H5A1.5 1.5 0 0 0 3.5 5v7A1.5 1.5 0 0 0 5 13.5h1.5" />
  </svg>
);
export const ThumbUp = ({ size = 18 }: P) => (
  <svg {...base(size)}>
    <path d="M6.5 9 9.3 3.2a1.9 1.9 0 0 1 2.4 2.1L11.2 8h3.6a1.8 1.8 0 0 1 1.8 2.1l-.9 5a1.8 1.8 0 0 1-1.8 1.4H6.5V9ZM6.5 9H4.2a.9.9 0 0 0-.9.9v5.7c0 .5.4.9.9.9h2.3" />
  </svg>
);
export const ThumbDown = ({ size = 18 }: P) => (
  <svg {...base(size)} style={{ transform: "rotate(180deg)" }}>
    <path d="M6.5 9 9.3 3.2a1.9 1.9 0 0 1 2.4 2.1L11.2 8h3.6a1.8 1.8 0 0 1 1.8 2.1l-.9 5a1.8 1.8 0 0 1-1.8 1.4H6.5V9ZM6.5 9H4.2a.9.9 0 0 0-.9.9v5.7c0 .5.4.9.9.9h2.3" />
  </svg>
);
export const Retry = ({ size = 18 }: P) => (
  <svg {...base(size)}>
    <path d="M16 10a6 6 0 1 1-1.8-4.3M16 3.5v3h-3" />
  </svg>
);
export const Expand = ({ size = 18 }: P) => (
  <svg {...base(size)}>
    <path d="M12 3.5h4.5V8M8 16.5H3.5V12M16.3 3.7 11.5 8.5M3.7 16.3l4.8-4.8" />
  </svg>
);
export const Close = ({ size }: P) => (
  <svg {...base(size)}>
    <path d="m5 5 10 10M15 5 5 15" />
  </svg>
);
export const Paperclip = ({ size }: P) => (
  <svg {...base(size)}>
    <path d="m15.5 9.5-5.8 5.8a3.5 3.5 0 0 1-5-5l6.3-6.3a2.3 2.3 0 0 1 3.3 3.3L8 13.6a1.2 1.2 0 0 1-1.7-1.7L12 6.2" />
  </svg>
);
export const Globe = ({ size }: P) => (
  <svg {...base(size)}>
    <circle cx="10" cy="10" r="7" />
    <path d="M3 10h14M10 3c2 2 2.8 4.4 2.8 7S12 15 10 17c-2-2-2.8-4.4-2.8-7S8 5 10 3Z" />
  </svg>
);
export const Sparkle = ({ size }: P) => (
  <svg {...base(size)}>
    <path d="M10 2.8c.5 3.6 3.6 6.7 7.2 7.2-3.6.5-6.7 3.6-7.2 7.2-.5-3.6-3.6-6.7-7.2-7.2 3.6-.5 6.7-3.6 7.2-7.2Z" />
  </svg>
);

/** Placeholder brand mark. Swap for the real logo file if you have one. */
export const BrandMark = ({ size = 24 }: P) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
    <circle cx="12" cy="12" r="8.5" />
    <path d="M12 3.5c2.4 2.2 3.6 5 3.6 8.5s-1.2 6.3-3.6 8.5M12 3.5C9.6 5.7 8.4 8.5 8.4 12s1.2 6.3 3.6 8.5M3.8 9.5h16.4M3.8 14.5h16.4" />
  </svg>
);
export const Check = ({ size }: P) => (
  <svg {...base(size)}>
    <path d="m4.5 10.5 3.5 3.5 7.5-8" />
  </svg>
);
export const Shield = ({ size }: P) => (
  <svg {...base(size)}>
    <path d="M10 2.5 4 5v4.5c0 3.8 2.6 6.6 6 8 3.4-1.4 6-4.2 6-8V5l-6-2.5Z" />
  </svg>
);
