import type { CSSProperties, ReactNode } from 'react';

interface IconProps {
  size?: number;
  className?: string;
  style?: CSSProperties;
  color?: string;
}

const mkIcon = (d: ReactNode) => ({ size = 16, className = '', style = {} }: IconProps = {}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"
    className={className} style={style}>
    {d}
  </svg>
);

export const I = {
  Home: mkIcon(<><path d="M3 9.5 12 3l9 6.5V20a1 1 0 0 1-1 1h-5v-7h-6v7H4a1 1 0 0 1-1-1z"/></>),
  Search: mkIcon(<><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/></>),
  Briefcase: mkIcon(<><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18"/></>),
  Bookmark: mkIcon(<><path d="M19 21 12 16 5 21V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></>),
  Chat: mkIcon(<><path d="M21 12a8 8 0 0 1-11.6 7.2L3 21l1.8-6.4A8 8 0 1 1 21 12z"/></>),
  Star: mkIcon(<><path d="m12 3 2.8 5.9 6.5.7-4.9 4.4 1.4 6.4L12 17.8l-5.8 3.5 1.4-6.4L2.7 9.6l6.5-.7z"/></>),
  Book: mkIcon(<><path d="M4 4.5A2.5 2.5 0 0 1 6.5 2H20v18H6.5A2.5 2.5 0 0 0 4 22.5zM20 20v2H6.5a2.5 2.5 0 0 1 0-5H20"/></>),
  Calendar: mkIcon(<><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/></>),
  Settings: mkIcon(<><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3h0a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8v0a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></>),
  Bell: mkIcon(<><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10.3 21a1.94 1.94 0 0 0 3.4 0"/></>),
  Plus: mkIcon(<><path d="M12 5v14M5 12h14"/></>),
  ArrowRight: mkIcon(<><path d="M5 12h14M13 5l7 7-7 7"/></>),
  ArrowUp: mkIcon(<><path d="m5 12 7-7 7 7M12 19V5"/></>),
  ArrowDown: mkIcon(<><path d="m19 12-7 7-7-7M12 5v14"/></>),
  ChevronLeft: mkIcon(<><path d="m15 18-6-6 6-6"/></>),
  ChevronRight: mkIcon(<><path d="m9 18 6-6-6-6"/></>),
  ChevronDown: mkIcon(<><path d="m6 9 6 6 6-6"/></>),
  Check: mkIcon(<><path d="M20 6 9 17l-5-5"/></>),
  X: mkIcon(<><path d="M18 6 6 18M6 6l12 12"/></>),
  MapPin: mkIcon(<><path d="M20 10c0 7-8 13-8 13s-8-6-8-13a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/></>),
  Clock: mkIcon(<><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></>),
  Users: mkIcon(<><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/></>),
  User: mkIcon(<><circle cx="12" cy="8" r="4"/><path d="M4 21v-1a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v1"/></>),
  Dollar: mkIcon(<><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></>),
  FileText: mkIcon(<><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h6M8 9h2"/></>),
  Send: mkIcon(<><path d="M22 2 11 13M22 2l-7 20-4-9-9-4z"/></>),
  Share: mkIcon(<><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 10.5 6.8-4M8.6 13.5l6.8 4"/></>),
  Building: mkIcon(<><rect x="4" y="2" width="16" height="20" rx="1"/><path d="M9 22v-4h6v4M8 6h.01M8 10h.01M8 14h.01M12 6h.01M12 10h.01M12 14h.01M16 6h.01M16 10h.01M16 14h.01"/></>),
  Trophy: mkIcon(<><path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0zM17 5h3v2a4 4 0 0 1-4 4M7 5H4v2a4 4 0 0 0 4 4"/></>),
  Code: mkIcon(<><path d="m16 18 6-6-6-6M8 6l-6 6 6 6"/></>),
  Sparkles: mkIcon(<><path d="M9.9 4.5 12 2l2.1 2.5L17 5l-2.5 2.1L17 10l-2.9.5L12 13l-2.1-2.5L7 10l2.5-2.9L7 5zM18 14l.7 2.3 2.3.7-2.3.7L18 20l-.7-2.3-2.3-.7 2.3-.7zM5 14l.7 2.3L8 17l-2.3.7L5 20l-.7-2.3L2 17l2.3-.7z"/></>),
  TrendUp: mkIcon(<><path d="m22 7-8.5 8.5-5-5L2 17M16 7h6v6"/></>),
  Filter: mkIcon(<><path d="M3 5h18M6 12h12M10 19h4"/></>),
  MoreH: mkIcon(<><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/></>),
  Eye: mkIcon(<><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></>),
  Edit: mkIcon(<><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7M18.5 2.5a2.1 2.1 0 1 1 3 3L12 15l-4 1 1-4z"/></>),
  Sliders: mkIcon(<><path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"/></>),
  Sun: mkIcon(<><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></>),
  Moon: mkIcon(<><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></>),
  Logo: ({ size = 24, color = 'currentColor' }: IconProps = {}) => (
    <svg viewBox="0 0 700 598" width={size} height={size} fill={color} xmlns="http://www.w3.org/2000/svg">
      <path d="M519.4 0c-23.7 0-47.2 4.5-69.1 13.5-21.9 8.9-41.8 22-58.5 38.6L179 261.8l-42.6-41.9a59.3 59.3 0 0 1 42.4-100.1 59.3 59.3 0 0 1 42.7 16.1L306.7 52A178.7 178.7 0 0 0 0 178.4a178.7 178.7 0 0 0 51.3 125.3l127.7 125.8L597.3 17.3A175 175 0 0 0 519.4 0Z"/>
      <path d="M682.4 101.2 519.4 261.8l-42.5-42-85.1 83.9 42.5 42-170.2 167.7 85.1 83.9 297.9-293.6a186.4 186.4 0 0 0 35.3-242.5Z"/>
    </svg>
  ),
  Verified: ({ size = 16 }: IconProps = {}) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 1.5l2.09 1.68 2.66-.42 1.18 2.43 2.54.87-.14 2.7 1.83 1.97-1.52 2.21.6 2.64-2.35 1.36-.87 2.54-2.7-.14-1.97 1.83-2.21-1.52-2.64.6-1.36-2.35-2.54-.87.14-2.7L1.91 12l1.52-2.21-.6-2.64 2.35-1.36.87-2.54 2.7.14L10.72 1.5z" fill="#1D9BF0"/>
      <path d="M9.5 12.5l2 2 4-4.5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
};
