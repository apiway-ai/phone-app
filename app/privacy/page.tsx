import { LegalPage, operator } from "@/lib/phone/legal";
import { PHONE } from "@/phone.config";

export const metadata = { title: "Privacy" };

export default function Privacy() {
  const o = operator();
  return (
    <LegalPage title="Privacy">
      <p>
        {PHONE.name} is made by {o.name}. This page says what the app keeps about you.
      </p>
      <p>The app keeps what you enter in it and, if you sign in, your email address. It does not sell your data and shows no ads.</p>
      <p>
        You can delete your account and data at any time: open <a className="underline" href="/delete-account">Delete account</a>.
      </p>
      {o.contact ? <p>Questions: {o.contact}</p> : null}
    </LegalPage>
  );
}
