import * as Icons from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";

import { OfflineBar, RegisterSW } from "@/components/phone/NativeBits";
import { PHONE } from "@/phone.config";

/**
 * The phone app's frame: a column the width of a phone, the content above, the tab bar at the bottom.
 * On a computer the column is centred. Every page renders inside it: `<PhoneShell active="learn">…</PhoneShell>`.
 */
export function PhoneShell({ active, title, children }: { active: string; title?: string; children: ReactNode }) {
  return (
    <div className="mx-auto flex min-h-dvh max-w-[480px] flex-col" style={{ background: PHONE.colors.background, color: PHONE.colors.ink }}>
      <RegisterSW />
      <OfflineBar />
      <header className="px-5 pb-2 pt-[max(1.25rem,env(safe-area-inset-top))]">
        <h1 className="text-balance text-[26px] font-semibold leading-tight">{title ?? PHONE.name}</h1>
      </header>
      <main className="flex-1 px-5 pb-28">{children}</main>
      <nav
        aria-label="Tabs"
        data-phone-tabs
        className="fixed inset-x-0 bottom-0 z-10 mx-auto flex max-w-[480px] justify-around border-t border-black/10 bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur"
      >
        {PHONE.tabs.map((tab) => {
          const Icon = (Icons as unknown as Record<string, Icons.LucideIcon>)[tab.icon] ?? Icons.Circle;
          const on = tab.key === active;
          return (
            <Link key={tab.key} href={tab.href} aria-current={on ? "page" : undefined} className="flex min-h-14 flex-1 flex-col items-center justify-center gap-0.5 text-[11px]" style={{ color: on ? PHONE.colors.accent : "#8a8a8a" }}>
              <Icon size={22} strokeWidth={on ? 2.25 : 1.75} />
              <span className="whitespace-nowrap">{tab.label}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
