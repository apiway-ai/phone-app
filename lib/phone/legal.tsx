import type { ReactNode } from "react";

import { PhoneShell } from "@/components/phone/PhoneShell";
import { PHONE } from "@/phone.config";

/** The pages both stores require: privacy, terms, support, account deletion. Edit the text; never remove the pages. */
export function LegalPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <PhoneShell active="" title={title}>
      <div className="space-y-3 text-[16px] leading-relaxed text-black/80">{children}</div>
    </PhoneShell>
  );
}

export function operator(): { name: string; contact: string } {
  return {
    name: process.env.APIWAY_OWNER_NAME || `the maker of ${PHONE.name}`,
    contact: PHONE.store.supportEmail || process.env.APIWAY_OWNER_CONTACT || "",
  };
}
