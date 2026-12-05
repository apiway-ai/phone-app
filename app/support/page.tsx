import { LegalPage, operator } from "@/lib/phone/legal";
import { PHONE } from "@/phone.config";

export const metadata = { title: "Support" };

export default function Support() {
  const o = operator();
  return (
    <LegalPage title="Support">
      <p>Need help with {PHONE.name}? {o.contact ? `Write to ${o.contact}.` : "Write to the maker of the app."}</p>
      <p>Both stores ask for this address as the support page.</p>
    </LegalPage>
  );
}
