import { PhoneShell } from "@/components/phone/PhoneShell";

// Example tab — replace with the app's own screen.
export default function Learn() {
  return (
    <PhoneShell active="learn" title="Learn">
      <ul className="space-y-3">
        {["First lesson", "Second lesson", "Third lesson"].map((name) => (
          <li key={name} className="flex min-h-14 items-center rounded-2xl border border-black/10 px-4 text-[17px]">
            {name}
          </li>
        ))}
      </ul>
    </PhoneShell>
  );
}
