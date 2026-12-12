import type { SVGProps } from "react";

const base: SVGProps<SVGSVGElement> = {
  width: 20,
  height: 20,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
};

type P = SVGProps<SVGSVGElement>;

export const PhoneIcon = (p: P) => (
  <svg {...base} {...p}>
    <path d="M5 4h3.5l1.8 4.5-2.2 1.4a11 11 0 0 0 5 5l1.4-2.2L19 14.5V18a2 2 0 0 1-2 2A13 13 0 0 1 3 6a2 2 0 0 1 2-2Z" />
  </svg>
);
export const PinIcon = (p: P) => (
  <svg {...base} {...p}>
    <path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11Z" />
    <circle cx="12" cy="10" r="2.3" />
  </svg>
);
export const MailIcon = (p: P) => (
  <svg {...base} {...p}>
    <rect x="3.5" y="5.5" width="17" height="13" rx="2" />
    <path d="m4 7 8 6 8-6" />
  </svg>
);
export const ClockIcon = (p: P) => (
  <svg {...base} {...p}>
    <circle cx="12" cy="12" r="8.5" />
    <path d="M12 7.5V12l3 2" />
  </svg>
);
export const ArrowIcon = (p: P) => (
  <svg {...base} width={16} height={16} {...p}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);
export const MenuIcon = (p: P) => (
  <svg {...base} {...p}>
    <path d="M4 7h16M4 12h16M4 17h16" />
  </svg>
);
export const CloseIcon = (p: P) => (
  <svg {...base} {...p}>
    <path d="M6 6l12 12M18 6 6 18" />
  </svg>
);
export const StarIcon = (p: P) => (
  <svg {...base} fill="currentColor" stroke="none" width={14} height={14} {...p}>
    <path d="m12 2.5 2.9 6.1 6.6.8-4.9 4.5 1.3 6.6L12 17.2 6.1 20.5l1.3-6.6L2.5 9.4l6.6-.8Z" />
  </svg>
);
export const AlertIcon = (p: P) => (
  <svg {...base} width={16} height={16} {...p}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7.5v5M12 16v.01" />
  </svg>
);

const sv = { width: 28, height: 28, strokeWidth: 1.3 };
export const ServiceIcons = {
  traditional: (p: P) => (
    <svg {...base} {...sv} {...p}>
      <path d="M12 3v3" />
      <circle cx="12" cy="10" r="3.2" />
      <path d="M12 13.2V21" />
    </svg>
  ),
  royal: (p: P) => (
    <svg {...base} {...sv} {...p}>
      <path d="m4 18 1.5-9 4.5 4 2-6 2 6 4.5-4L20 18Z" />
      <path d="M4 21h16" />
    </svg>
  ),
  aroma: (p: P) => (
    <svg {...base} {...sv} {...p}>
      <path d="M12 3.5s5.5 5.8 5.5 10a5.5 5.5 0 0 1-11 0c0-4.2 5.5-10 5.5-10Z" />
    </svg>
  ),
  herbal: (p: P) => (
    <svg {...base} {...sv} {...p}>
      <path d="M12 21v-9" />
      <path d="M12 12c-3 0-4.5-2-4.5-4.5C10 7.5 12 9 12 12Zm0 0c3 0 4.5-2 4.5-4.5-2.5 0-4.5 1.5-4.5 4.5Z" />
      <path d="M12 7V3" />
    </svg>
  ),
  pregnancy: (p: P) => (
    <svg {...base} {...sv} {...p}>
      <path d="M5 19c0-8 5-13 14-14 0 9-5 14-14 14Z" />
      <path d="M5 19 13 11" />
    </svg>
  ),
  couples: (p: P) => (
    <svg {...base} {...sv} {...p}>
      <circle cx="9" cy="12" r="4" />
      <circle cx="15" cy="12" r="4" />
    </svg>
  ),
};

export const PersonIcon = (p: P) => (
  <svg {...base} {...p}>
    <circle cx="12" cy="8" r="3.5" />
    <path d="M5 20c0-3.9 3.1-7 7-7s7 3.1 7 7" />
  </svg>
);
export const ParkingIcon = (p: P) => (
  <svg {...base} {...p}>
    <rect x="4" y="4" width="16" height="16" rx="3" />
    <path d="M10 16V8h3a2.5 2.5 0 0 1 0 5h-3" />
  </svg>
);
export const CalendarIcon = (p: P) => (
  <svg {...base} {...p}>
    <rect x="4" y="5.5" width="16" height="14.5" rx="2" />
    <path d="M4 10h16M8.5 3.5v4M15.5 3.5v4" />
  </svg>
);
export const GiftIcon = (p: P) => (
  <svg {...base} {...p}>
    <rect x="4" y="9" width="16" height="11" rx="1.5" />
    <path d="M3.5 9h17M12 9v11M12 9S10.5 4.5 8 5.5 9 9 12 9Zm0 0s1.5-4.5 4-3.5S15 9 12 9Z" />
  </svg>
);
