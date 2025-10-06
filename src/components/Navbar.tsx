"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  AcademicCapIcon,
  BanknotesIcon,
  BellIcon,
  BuildingStorefrontIcon,
  ChevronDownIcon,
  ClassroomIcon,
  CurrencyDollarIcon,
  DashboardIcon,
  CogIcon,
  DocumentTextIcon,
  HomeIcon,
  LightningIcon,
  SearchIcon,
  StreamIcon,
  TruckIcon,
  UsersIcon,
} from "@/components/icons";

type MenuItem = {
  label: string;
  href?: string;
  icon: (props: { size?: number; className?: string }) => JSX.Element;
  children?: Array<{ label: string; href?: string; icon: MenuItem["icon"] }>;
};

const MENU: MenuItem[] = [
  {
    label: "Home",
    href: "/",
    icon: HomeIcon,
    children: [
      { label: "Dashboard", href: "/", icon: DashboardIcon },
      { label: "Manage Dashboard", href: "/dashboard/manage", icon: CogIcon },
      { label: "Manage Quick Actions", href: "/dashboard/actions", icon: LightningIcon },
    ],
  },
  {
    label: "User Management",
    href: "/users",
    icon: UsersIcon,
  },
  {
    label: "Academics",
    href: "/academics",
    icon: AcademicCapIcon,
    children: [
      { label: "Classrooms", href: "/academics/classrooms", icon: ClassroomIcon },
      { label: "Academic Year", href: "/academics/years", icon: CalendarIcon },
      { label: "Curricula", href: "/academics/curricula", icon: BookOpenIcon },
      { label: "Streams", href: "/academics/streams", icon: StreamIcon },
    ],
  },
  {
    label: "Finance",
    href: "/finance",
    icon: BanknotesIcon,
    children: [
      { label: "Suppliers", href: "/finance/suppliers", icon: BuildingStorefrontIcon },
      { label: "Supplier Bills", href: "/finance/bills", icon: DocumentTextIcon },
      { label: "Journal Entries", href: "/finance/journal-entries", icon: LedgerIcon },
      { label: "Fee Structures", href: "/finance/fees", icon: CurrencyDollarIcon },
    ],
  },
  {
    label: "Transportation",
    href: "/transportation",
    icon: TruckIcon,
  },
];

function classNames(...classes: Array<string | false | undefined>) {
  return classes.filter(Boolean).join(" ");
}

export default function Navbar() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [overlayVisible, setOverlayVisible] = useState(false);
  const closeTimeout = useRef<number | null>(null);

  useEffect(() => {
    setOverlayVisible(openIndex !== null && Boolean(MENU[openIndex]?.children?.length));
  }, [openIndex]);

  function handleOpen(index: number | null) {
    if (closeTimeout.current) {
      window.clearTimeout(closeTimeout.current);
      closeTimeout.current = null;
    }
    setOpenIndex(index);
  }

  function scheduleClose() {
    if (closeTimeout.current) return;
    closeTimeout.current = window.setTimeout(() => {
      setOpenIndex(null);
      closeTimeout.current = null;
    }, 150);
  }

  return (
    <div className="sticky top-0 z-50 backdrop-blur supports-[backdrop-filter]:bg-white/60 bg-white/80 dark:bg-black/60 border-b border-black/10 dark:border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center gap-4">
          <Link href="/" className="shrink-0 font-semibold tracking-tight text-xl">
            E-Skolhub
          </Link>

          <div className="relative flex-1 max-w-xl">
            <div className="pointer-events-none absolute inset-y-0 left-0 pl-3 flex items-center text-gray-500">
              <SearchIcon size={18} />
            </div>
            <input
              className="w-full pl-9 pr-3 py-2 rounded-md border border-black/10 dark:border-white/10 bg-white/70 dark:bg-white/5 focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder:text-gray-500"
              placeholder="Search..."
              aria-label="Search"
            />
          </div>

          <button
            className="inline-flex items-center gap-2 rounded-md px-3 py-2 bg-blue-600 text-white hover:bg-blue-700 active:bg-blue-800"
            type="button"
          >
            <PlusIcon size={18} />
            Add
          </button>

          <button aria-label="Notifications" className="relative p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/10">
            <BellIcon size={20} />
            <span className="absolute -top-0.5 -right-0.5 inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-red-500 text-[10px] text-white px-1">
              3
            </span>
          </button>

          <Image
            src="/avatar.svg"
            alt="Profile"
            width={32}
            height={32}
            className="rounded-full border border-black/10 dark:border-white/10 object-cover"
          />
        </div>

        <nav className="relative">
          <ul className="flex gap-6 text-sm font-medium">
            {MENU.map((item, index) => {
              const isOpen = openIndex === index && Boolean(item.children?.length);
              return (
                <li key={item.label} className="relative"
                    onMouseEnter={() => handleOpen(index)}
                    onMouseLeave={scheduleClose}
                >
                  <div className={classNames(
                    "flex items-center gap-2 py-3 cursor-pointer select-none",
                    isOpen && "text-blue-600"
                  )}>
                    <item.icon size={18} />
                    <span>{item.label}</span>
                    {item.children && <ChevronDownIcon size={16} />}
                  </div>

                  {isOpen && item.children && (
                    <div className="absolute left-0 top-full mt-1 w-72 rounded-lg border border-black/10 dark:border-white/10 bg-white/90 dark:bg-zinc-900/90 backdrop-blur shadow-lg p-2 z-50">
                      {item.children.map((sub) => (
                        <Link
                          key={sub.label}
                          href={sub.href ?? "#"}
                          className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-black/5 dark:hover:bg-white/10"
                        >
                          <sub.icon size={18} />
                          <span>{sub.label}</span>
                        </Link>
                      ))}
                    </div>
                  )}
                </li>
              );
            })}
          </ul>

          {overlayVisible && (
            <div className="pointer-events-none fixed inset-0 z-40 backdrop-blur-sm bg-black/10 dark:bg-black/20" />
          )}
        </nav>
      </div>
    </div>
  );
}
