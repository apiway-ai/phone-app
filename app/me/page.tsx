import { NotifyButton, ShareButton } from "@/components/phone/NativeBits";
import { PhoneShell } from "@/components/phone/PhoneShell";
import { PHONE } from "@/phone.config";

// Example tab — replace with the app's own screen (profile, progress, settings). Keep the native bits: the stores
// refuse an app that is only a website in a frame, and these (notifications, share sheet) are real phone features.
export default function Me() {
  return (
    <PhoneShell active="me" title="Me">
      <p className="text-[17px] text-black/70">Your progress will be here.</p>
      <div className="mt-6 flex flex-wrap gap-3">
        <NotifyButton />
        <ShareButton title={PHONE.name} text={PHONE.tagline} />
      </div>
      <nav className="mt-10 flex flex-col text-[15px] text-black/60">
        <a className="min-h-11 py-2" href="/privacy">Privacy</a>
        <a className="min-h-11 py-2" href="/terms">Terms</a>
        <a className="min-h-11 py-2" href="/support">Support</a>
        <a className="min-h-11 py-2" href="/delete-account">Delete my account</a>
      </nav>
    </PhoneShell>
  );
}
