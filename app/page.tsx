import { PhoneShell } from "@/components/phone/PhoneShell";
import { PHONE } from "@/phone.config";

export default function Home() {
  return (
    <PhoneShell active="home">
      <p className="text-[17px] text-black/70">{PHONE.tagline}</p>
      <a href="/learn" className="mt-6 flex min-h-14 items-center justify-center rounded-2xl bg-black text-[17px] font-medium text-white">
        Start
      </a>
    </PhoneShell>
  );
}
