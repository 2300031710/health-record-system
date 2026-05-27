"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export type NavItem = {
  href: string;
  label: string;
  icon?: string;
};

export function Sidebar({
  title,
  navItems,
}: {
  title: string;
  navItems: NavItem[];
}) {
  const pathname = usePathname();

  return (
    <aside className="flex w-64 flex-col border-r border-slate-200 bg-white">
      <div className="border-b border-slate-200 px-6 py-5">
        <div className="flex items-center gap-2">
          <span className="text-xl">⚕</span>
          <span className="font-bold text-slate-900">{title}</span>
        </div>
      </div>
      <nav className="flex-1 space-y-1 p-4">
        {navItems.map((item) => {
          const active = pathname === item.href || pathname.startsWith(item.href + "/");
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition ${
                active
                  ? "bg-primary-50 text-primary-700"
                  : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
              }`}
            >
              {item.icon && <span>{item.icon}</span>}
              <span className="flex-1">{item.label}</span>
            </Link>
          );
        })}
      </nav>
      <div className="border-t border-slate-200 p-4">
        <form action="/api/auth/logout" method="POST">
          <button type="submit" className="w-full rounded-lg px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50">
            Sign Out
          </button>
        </form>
      </div>
    </aside>
  );
}
