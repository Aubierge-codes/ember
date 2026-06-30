import React from 'react';

export type IconProps = {
  size?: number;
  color?: string;
  strokeWidth?: number;
  className?: string;
  style?: React.CSSProperties;
};

const base = (size: number, children: React.ReactNode, sw = 1.75, extra?: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
    stroke={extra?.color ?? 'currentColor'} strokeWidth={sw}
    strokeLinecap="round" strokeLinejoin="round"
    className={extra?.className} style={extra?.style} aria-hidden="true">
    {children}
  </svg>
);

export const SunIcon = ({ size = 20, ...p }: IconProps) => base(size, <><circle cx="12" cy="12" r="4" /><line x1="12" y1="2" x2="12" y2="4" /><line x1="12" y1="20" x2="12" y2="22" /><line x1="4.22" y1="4.22" x2="5.64" y2="5.64" /><line x1="18.36" y1="18.36" x2="19.78" y2="19.78" /><line x1="2" y1="12" x2="4" y2="12" /><line x1="20" y1="12" x2="22" y2="12" /><line x1="4.22" y1="19.78" x2="5.64" y2="18.36" /><line x1="18.36" y1="5.64" x2="19.78" y2="4.22" /></>, p.strokeWidth, p);

export const MoonIcon = ({ size = 20, ...p }: IconProps) => base(size, <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />, p.strokeWidth, p);

export const LockIcon = ({ size = 20, ...p }: IconProps) => base(size, <><rect x="3" y="11" width="18" height="11" rx="2" ry="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></>, p.strokeWidth, p);

export const ArrowRightIcon = ({ size = 16, ...p }: IconProps) => base(size, <><line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" /></>, p.strokeWidth, p);

export const PlusIcon = ({ size = 16, ...p }: IconProps) => base(size, <><line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" /></>, p.strokeWidth, p);

export const MinusIcon = ({ size = 16, ...p }: IconProps) => base(size, <line x1="5" y1="12" x2="19" y2="12" />, p.strokeWidth, p);

export const XIcon = ({ size = 16, ...p }: IconProps) => base(size, <><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></>, p.strokeWidth, p);

export const MenuIcon = ({ size = 20, ...p }: IconProps) => base(size, <><line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="18" x2="21" y2="18" /></>, p.strokeWidth, p);

export const CalendarIcon = ({ size = 20, ...p }: IconProps) => base(size, <><rect x="3" y="4" width="18" height="18" rx="2" ry="2" /><line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" /><line x1="3" y1="10" x2="21" y2="10" /></>, p.strokeWidth, p);

export const TrophyIcon = ({ size = 20, ...p }: IconProps) => base(size, <><polyline points="6 9 6 2 18 2 18 9" /><path d="M6 18H4a2 2 0 0 1-2-2v-1a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v1a2 2 0 0 1-2 2h-2" /><rect x="8" y="18" width="8" height="4" /><path d="M6 9a6 6 0 0 0 12 0" /></>, p.strokeWidth, p);

export const ZapIcon = ({ size = 20, ...p }: IconProps) => base(size, <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />, p.strokeWidth, p);

export const DollarIcon = ({ size = 20, ...p }: IconProps) => base(size, <><line x1="12" y1="1" x2="12" y2="23" /><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" /></>, p.strokeWidth, p);

export const PackageIcon = ({ size = 20, ...p }: IconProps) => base(size, <><line x1="16.5" y1="9.4" x2="7.5" y2="4.21" /><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" /><polyline points="3.27 6.96 12 12.01 20.73 6.96" /><line x1="12" y1="22.08" x2="12" y2="12" /></>, p.strokeWidth, p);

export const StoreIcon = ({ size = 20, ...p }: IconProps) => base(size, <><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /><polyline points="9 22 9 12 15 12 15 22" /></>, p.strokeWidth, p);

export const UsersIcon = ({ size = 20, ...p }: IconProps) => base(size, <><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></>, p.strokeWidth, p);

export const TrendingUpIcon = ({ size = 20, ...p }: IconProps) => base(size, <><polyline points="23 6 13.5 15.5 8.5 10.5 1 18" /><polyline points="17 6 23 6 23 12" /></>, p.strokeWidth, p);

export const UtensilsIcon = ({ size = 20, ...p }: IconProps) => base(size, <><path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2" /><line x1="7" y1="2" x2="7" y2="22" /><path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3zm0 0v7" /></>, p.strokeWidth, p);

export const CocktailIcon = ({ size = 20, ...p }: IconProps) => base(size, <><path d="M8 22h8M12 11v11M3 3l7 8h4l7-8" /><path d="M8 3h8" /></>, p.strokeWidth, p);

export const CakeIcon = ({ size = 20, ...p }: IconProps) => base(size, <><path d="M20 21v-8a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8" /><path d="M4 16s.5-1 2-1 2.5 2 4 2 2.5-2 4-2 2.5 2 4 2 2-1 2-1" /><path d="M2 21h20" /><path d="M7 8v2" /><path d="M12 8v2" /><path d="M17 8v2" /><path d="M7 4h.01" /><path d="M12 4h.01" /><path d="M17 4h.01" /></>, p.strokeWidth, p);

export const TagIcon = ({ size = 20, ...p }: IconProps) => base(size, <><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z" /><line x1="7" y1="7" x2="7.01" y2="7" /></>, p.strokeWidth, p);

export const StarIcon = ({ size = 20, ...p }: IconProps) => base(size, <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />, p.strokeWidth, p);

export const FlameIcon = ({ size = 20, ...p }: IconProps) => base(size, <path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z" />, p.strokeWidth, p);

export const TruckIcon = ({ size = 20, ...p }: IconProps) => base(size, <><rect x="1" y="3" width="15" height="13" /><polygon points="16 8 20 8 23 11 23 16 16 16 16 8" /><circle cx="5.5" cy="18.5" r="2.5" /><circle cx="18.5" cy="18.5" r="2.5" /></>, p.strokeWidth, p);

export const ShoppingBagIcon = ({ size = 20, ...p }: IconProps) => base(size, <><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" /><line x1="3" y1="6" x2="21" y2="6" /><path d="M16 10a4 4 0 0 1-8 0" /></>, p.strokeWidth, p);

export const CheckCircleIcon = ({ size = 20, ...p }: IconProps) => base(size, <><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" /></>, p.strokeWidth, p);

export const ClockIcon = ({ size = 20, ...p }: IconProps) => base(size, <><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></>, p.strokeWidth, p);

export const SmartphoneIcon = ({ size = 20, ...p }: IconProps) => base(size, <><rect x="5" y="2" width="14" height="20" rx="2" ry="2" /><line x1="12" y1="18" x2="12.01" y2="18" /></>, p.strokeWidth, p);

export const ShieldIcon = ({ size = 20, ...p }: IconProps) => base(size, <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />, p.strokeWidth, p);

export const BuildingIcon = ({ size = 20, ...p }: IconProps) => base(size, <><rect x="3" y="2" width="18" height="20" rx="1" /><path d="M8 6h.01M16 6h.01M8 10h.01M16 10h.01M8 14h.01M16 14h.01M8 18h.01M16 18h.01" /></>, p.strokeWidth, p);

export const GiftIcon = ({ size = 20, ...p }: IconProps) => base(size, <><polyline points="20 12 20 22 4 22 4 12" /><rect x="2" y="7" width="20" height="5" /><line x1="12" y1="22" x2="12" y2="7" /><path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z" /><path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z" /></>, p.strokeWidth, p);

export const MapPinIcon = ({ size = 20, ...p }: IconProps) => base(size, <><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" /></>, p.strokeWidth, p);

export const HeartIcon = ({ size = 20, ...p }: IconProps) => base(size, <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />, p.strokeWidth, p);

export const CameraIcon = ({ size = 20, ...p }: IconProps) => base(size, <><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" /><circle cx="12" cy="13" r="4" /></>, p.strokeWidth, p);

export const RocketIcon = ({ size = 20, ...p }: IconProps) => base(size, <><path d="M22 2s-8 2-10 4-4.5 6-4.5 6-.5 0-1.5 1L2 18s2 2 4 4l5-3.5c1-1 1-1.5 1-1.5s4-2.5 6-4.5 4-10 4-10z" /><path d="M9 15l-3 3" /><path d="M15 9l3-3" /><path d="M9 22L12 19" /><path d="M22 2L19 5" /></>, p.strokeWidth, p);

export const CardIcon = ({ size = 20, ...p }: IconProps) => base(size, <><rect x="1" y="4" width="22" height="16" rx="2" ry="2" /><line x1="1" y1="10" x2="23" y2="10" /></>, p.strokeWidth, p);

export const HomeIcon = ({ size = 20, ...p }: IconProps) => base(size, <><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /><polyline points="9 22 9 12 15 12 15 22" /></>, p.strokeWidth, p);

export const ActivityIcon = ({ size = 20, ...p }: IconProps) => base(size, <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />, p.strokeWidth, p);