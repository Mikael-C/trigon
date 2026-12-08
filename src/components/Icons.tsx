import type { ReactElement, SVGProps } from 'react';
import type { OpportunityIcon, SocialPlatform, WhyGoldIcon } from '../data/content';

type P = SVGProps<SVGSVGElement>;

const base: P = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.5,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
};

export const ArrowRight = (p: P) => (
  <svg {...base} {...p}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);
export const ArrowLeft = (p: P) => (
  <svg {...base} {...p}>
    <path d="M19 12H5M11 6l-6 6 6 6" />
  </svg>
);
export const Close = (p: P) => (
  <svg {...base} {...p}>
    <path d="M6 6l12 12M18 6L6 18" />
  </svg>
);
export const Send = (p: P) => (
  <svg {...base} {...p}>
    <path d="M4 12l16-8-6 16-2.5-6.5L4 12z" />
  </svg>
);
export const Chat = (p: P) => (
  <svg {...base} {...p}>
    <path d="M4 5h16v11H9l-5 4V5z" />
  </svg>
);

const opp: Record<OpportunityIcon, ReactElement> = {
  bonus: (
    <>
      <path d="M3 9l3-5h12l3 5-9 11L3 9z" />
      <path d="M3 9h18M9 4l3 16M15 4l-3 16" />
    </>
  ),
  portfolio: (
    <>
      <path d="M4 20V10M10 20V4M16 20v-7M22 20H2" />
    </>
  ),
  team: (
    <>
      <circle cx="12" cy="5" r="2.5" />
      <circle cx="5" cy="18" r="2.5" />
      <circle cx="19" cy="18" r="2.5" />
      <path d="M10.6 7.2L6.4 15.8M13.4 7.2l4.2 8.6M7.5 18h9" />
    </>
  ),
  leader: (
    <>
      <path d="M3 18h18M5 18l-1-10 5 4 3-7 3 7 5-4-1 10" />
    </>
  ),
  globe: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c3 3.2 3 14.8 0 18M12 3c-3 3.2-3 14.8 0 18" />
    </>
  ),
};

export const OppIcon = ({ name }: { name: OpportunityIcon }) => <svg {...base}>{opp[name]}</svg>;

const whyGold: Record<WhyGoldIcon, ReactElement> = {
  shield: (
    <>
      <path d="M12 3l7 3v5c0 5-3 8.5-7 10-4-1.5-7-5-7-10V6l7-3z" />
      <path d="M9.5 12l2 2 3.5-4" />
    </>
  ),
  vault: (
    <>
      <rect x="3" y="4" width="18" height="16" rx="2.5" />
      <circle cx="12" cy="12" r="3.5" />
      <path d="M12 8.5V7M12 17v-1.5M8.5 12H7M17 12h-1.5" />
    </>
  ),
  liquidity: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M2.5 12h19M12 3a13 13 0 0 1 0 18M12 3a13 13 0 0 0 0 18" />
    </>
  ),
  reserve: (
    <>
      <path d="M3 20h18M5 20V10l7-5 7 5v10" />
      <path d="M9 20v-6h6v6M12 9.5v.01" />
    </>
  ),
};

export const WhyGoldIconEl = ({ name }: { name: WhyGoldIcon }) => <svg {...base}>{whyGold[name]}</svg>;

export const ArrowUpRight = (p: P) => (
  <svg {...base} {...p}>
    <path d="M7 17L17 7M9 7h8v8" />
  </svg>
);

export const YouTubeIcon = (p: P) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...p}>
    <rect x="2.5" y="5.5" width="19" height="13" rx="4" />
    <polygon points="10,9.2 15.8,12 10,14.8" fill="currentColor" stroke="none" />
  </svg>
);

export const TelegramIcon = (p: P) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...p}>
    <path d="M21.2 4.6L2.8 11.7c-.8.3-.8 1.4.1 1.7l4.6 1.5 1.8 5.4c.2.7 1.1.9 1.6.3l2.6-2.8 4.8 3.5c.6.4 1.5.1 1.7-.7L22 5.7c.2-.9-.6-1.4-1.4-1.1z" />
    <path d="M7.5 14.9l11.2-7.8-8.3 9.2" />
  </svg>
);

export const WhatsAppIcon = (p: P) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...p}>
    <path d="M20.2 11.7a8.2 8.2 0 0 1-12.1 7.2L3.5 20.3l1.4-4.4a8.2 8.2 0 1 1 15.3-4.2z" />
    <path d="M9.4 8.7c-.2-.5-.4-.5-.7-.5h-.5c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.3s1 2.7 1.2 2.9c.1.2 2 3.1 4.9 4.3 2.4 1 2.9.8 3.4.7.5-.1 1.7-.7 1.9-1.4.2-.7.2-1.3.2-1.4-.1-.1-.3-.2-.7-.4l-1.8-.9c-.3-.1-.5-.2-.7.2-.2.3-.8.9-.9 1.1-.2.2-.3.2-.7 0-.3-.2-1.4-.5-2.7-1.6-1-.9-1.6-2-1.8-2.3-.2-.3 0-.5.1-.7l.5-.6c.2-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.7-1.8z" />
  </svg>
);

export function SocialIcon({ platform, ...p }: P & { platform: SocialPlatform }) {
  if (platform === 'youtube') return <YouTubeIcon {...p} />;
  if (platform === 'telegram') return <TelegramIcon {...p} />;
  return <WhatsAppIcon {...p} />;
}
