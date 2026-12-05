// Small hand-drawn line icons (original SVG, no icon library needed). Decorative: aria-hidden.
import type { SVGProps } from 'react';

type IconProps = SVGProps<SVGSVGElement> & { size?: number };

function Icon({ size = 18, children, ...rest }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...rest}
    >
      {children}
    </svg>
  );
}

export const IconArrowRight = (p: IconProps) => <Icon {...p}><path d="M5 12h14M13 6l6 6-6 6" /></Icon>;
export const IconExternal = (p: IconProps) => <Icon {...p}><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" /></Icon>;
export const IconMenu = (p: IconProps) => <Icon {...p}><path d="M4 7h16M4 12h16M4 17h10" /></Icon>;
export const IconClose = (p: IconProps) => <Icon {...p}><path d="M6 6l12 12M18 6L6 18" /></Icon>;
export const IconSun = (p: IconProps) => <Icon {...p}><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></Icon>;
export const IconMoon = (p: IconProps) => <Icon {...p}><path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z" /></Icon>;
export const IconMail = (p: IconProps) => <Icon {...p}><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 6 9-6" /></Icon>;
export const IconCode = (p: IconProps) => <Icon {...p}><path d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16" /></Icon>;
export const IconBriefcase = (p: IconProps) => <Icon {...p}><rect x="3" y="7" width="18" height="13" rx="2" /><path d="M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2M3 13h18" /></Icon>;
export const IconCopy = (p: IconProps) => <Icon {...p}><rect x="9" y="9" width="11" height="11" rx="2" /><path d="M5 15V5a1 1 0 0 1 1-1h10" /></Icon>;
export const IconCheck = (p: IconProps) => <Icon {...p}><path d="M5 12l5 5 9-10" /></Icon>;
export const IconMountain = (p: IconProps) => <Icon {...p}><path d="M3 20l6-11 4 7 3-4 5 8z" /><path d="M8 11.5l1-2 1.5 2.5" /></Icon>;
export const IconDumbbell = (p: IconProps) => <Icon {...p}><path d="M4 9v6M7 7v10M17 7v10M20 9v6M7 12h10" /></Icon>;
export const IconGlove = (p: IconProps) => <Icon {...p}><path d="M7 10V7a4 4 0 0 1 8 0v1h1a3 3 0 0 1 3 3v3a6 6 0 0 1-6 6h-2a5 5 0 0 1-5-5v-2a3 3 0 0 1 1-3zM7 15h10" /></Icon>;
export const IconChess = (p: IconProps) => <Icon {...p}><path d="M9 20h6M8 17h8l-1-5h-6zM10 12l-1-3h6l-1 3M12 9V4M10 5h4" /></Icon>;
export const IconGamepad = (p: IconProps) => <Icon {...p}><rect x="2.5" y="7" width="19" height="11" rx="5" /><path d="M7 11v3M5.5 12.5h3M15.5 12h.01M18 14h.01" /></Icon>;
export const IconGuitar = (p: IconProps) => <Icon {...p}><path d="M19 3l2 2-6.5 6.5M14.5 11.5a3 3 0 0 0-4.2 0 2 2 0 0 1-1.8.6A3.5 3.5 0 0 0 5 15.5 4 4 0 0 0 8.5 19a3.5 3.5 0 0 0 3.4-3.5 2 2 0 0 1 .6-1.8 3 3 0 0 0 0-4.2zM9 15h.01" /></Icon>;
