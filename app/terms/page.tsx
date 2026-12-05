import { LegalPage, operator } from "@/lib/phone/legal";
import { PHONE } from "@/phone.config";

export const metadata = { title: "Terms" };

export default function Terms() {
  const o = operator();
  return (
    <LegalPage title="Terms of use">
      <p>
        By using {PHONE.name} you agree to use it lawfully and not to harm it or other people. {o.name} may change the app or
        these terms; the latest version is on this page.
      </p>
      <p>The app is provided as it is, without a promise that it will always be available.</p>
      {o.contact ? <p>Contact: {o.contact}</p> : null}
    </LegalPage>
  );
}
