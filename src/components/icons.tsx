import * as React from "react";

export type IconProps = React.SVGProps<SVGSVGElement> & { size?: number };

function withSize(props: IconProps): React.SVGProps<SVGSVGElement> {
  const { size = 24, ...rest } = props;
  return { width: size, height: size, ...rest };
}

export function HomeIcon(props: IconProps) {
  return (
    <svg
      {...withSize(props)}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M3 10.5 12 3l9 7.5"></path>
      <path d="M5 9.5V20a1 1 0 0 0 1 1h4v-6h4v6h4a1 1 0 0 0 1-1V9.5"></path>
    </svg>
  );
}

export function UsersIcon(props: IconProps) {
  return (
    <svg
      {...withSize(props)}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M16 21v-2a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v2"></path>
      <circle cx="9" cy="7" r="4"></circle>
      <path d="M22 21v-2a4 4 0 0 0-3-3.87"></path>
      <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
    </svg>
  );
}

export function AcademicCapIcon(props: IconProps) {
  return (
    <svg
      {...withSize(props)}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="m22 10-10-6L2 10l10 6 5-3"></path>
      <path d="M6 12v5a4 4 0 0 0 8 0v-3"></path>
    </svg>
  );
}

export function BanknotesIcon(props: IconProps) {
  return (
    <svg
      {...withSize(props)}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <rect x="3" y="6" width="18" height="12" rx="2"></rect>
      <circle cx="12" cy="12" r="3"></circle>
      <path d="M7 9h.01M17 15h.01"></path>
    </svg>
  );
}

export function TruckIcon(props: IconProps) {
  return (
    <svg
      {...withSize(props)}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M10 17H4a2 2 0 0 1-2-2V7h10v10"></path>
      <path d="M14 17h1a3 3 0 0 0 3-3V9h2l2 3v5h-2"></path>
      <circle cx="7" cy="17" r="2"></circle>
      <circle cx="17" cy="17" r="2"></circle>
    </svg>
  );
}

export function DashboardIcon(props: IconProps) {
  return (
    <svg
      {...withSize(props)}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <rect x="3" y="3" width="7" height="7" rx="2"></rect>
      <rect x="14" y="3" width="7" height="7" rx="2"></rect>
      <rect x="14" y="14" width="7" height="7" rx="2"></rect>
      <rect x="3" y="14" width="7" height="7" rx="2"></rect>
    </svg>
  );
}

export function CogIcon(props: IconProps) {
  return (
    <svg
      {...withSize(props)}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z"></path>
      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06A2 2 0 1 1 7.04 3l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06A2 2 0 1 1 21 7.04l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c0 .65.39 1.24 1 1.51V12c-.61.27-1 .86-1 1.49Z"></path>
    </svg>
  );
}

export function LightningIcon(props: IconProps) {
  return (
    <svg
      {...withSize(props)}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M13 2 3 14h7l-1 8 10-12h-7l1-8Z"></path>
    </svg>
  );
}

export function ClassroomIcon(props: IconProps) {
  return (
    <svg
      {...withSize(props)}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M3 10l9-7 9 7v10a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1V10Z"></path>
    </svg>
  );
}

export function CalendarIcon(props: IconProps) {
  return (
    <svg
      {...withSize(props)}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <rect x="3" y="4" width="18" height="18" rx="2"></rect>
      <path d="M16 2v4M8 2v4M3 10h18"></path>
    </svg>
  );
}

export function BookOpenIcon(props: IconProps) {
  return (
    <svg
      {...withSize(props)}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M2 4h7a4 4 0 0 1 4 4v12a4 4 0 0 0-4-4H2z"></path>
      <path d="M22 4h-7a4 4 0 0 0-4 4v12a4 4 0 0 1 4-4h7z"></path>
    </svg>
  );
}

export function StreamIcon(props: IconProps) {
  return (
    <svg
      {...withSize(props)}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M3 6c3 2 6 2 9 0s6-2 9 0"></path>
      <path d="M3 12c3 2 6 2 9 0s6-2 9 0"></path>
      <path d="M3 18c3 2 6 2 9 0s6-2 9 0"></path>
    </svg>
  );
}

export function BuildingStorefrontIcon(props: IconProps) {
  return (
    <svg
      {...withSize(props)}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M3 9h18l-2-5H5L3 9Z"></path>
      <path d="M4 9v9a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9"></path>
      <path d="M9 13h6v7H9z"></path>
    </svg>
  );
}

export function DocumentTextIcon(props: IconProps) {
  return (
    <svg
      {...withSize(props)}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
      <path d="M14 2v6h6"></path>
      <path d="M16 13H8M16 17H8M10 9H8"></path>
    </svg>
  );
}

export function LedgerIcon(props: IconProps) {
  return (
    <svg
      {...withSize(props)}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <rect x="4" y="3" width="16" height="18" rx="2"></rect>
      <path d="M8 7h8M8 11h8M8 15h6"></path>
    </svg>
  );
}

export function CurrencyDollarIcon(props: IconProps) {
  return (
    <svg
      {...withSize(props)}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M12 1v22"></path>
      <path d="M17 5.5A4.5 4.5 0 0 0 12 2H9a3 3 0 1 0 0 6h6a3 3 0 1 1 0 6H8.5A4.5 4.5 0 0 1 4 9.5"></path>
    </svg>
  );
}

export function BellIcon(props: IconProps) {
  return (
    <svg
      {...withSize(props)}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M6 8a6 6 0 1 1 12 0c0 7 3 5 3 9H3c0-4 3-2 3-9Z"></path>
      <path d="M10 21a2 2 0 0 0 4 0"></path>
    </svg>
  );
}

export function PlusIcon(props: IconProps) {
  return (
    <svg
      {...withSize(props)}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M12 5v14M5 12h14"></path>
    </svg>
  );
}

export function SearchIcon(props: IconProps) {
  return (
    <svg
      {...withSize(props)}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <circle cx="11" cy="11" r="7"></circle>
      <path d="m21 21-4.35-4.35"></path>
    </svg>
  );
}

export function ChevronDownIcon(props: IconProps) {
  return (
    <svg
      {...withSize(props)}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="m6 9 6 6 6-6"></path>
    </svg>
  );
}
