import { PhoneShell } from "@/components/phone/PhoneShell";

export default function Offline() {
  return (
    <PhoneShell active="home" title="No connection">
      <p className="text-[17px] leading-relaxed">The phone is offline. Screens you opened before still work. This one needs the network.</p>
    </PhoneShell>
  );
}
