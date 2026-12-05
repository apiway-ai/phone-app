"use client";

import { useEffect, useState, type ReactNode } from "react";

/**
 * Wrap every screen that sends what people type or upload to an AI. Apple 5.1.2 asks the app to say who gets the data
 * and to ask before the first send. Shown once; the answer is kept on the phone.
 */
export function AiConsent({ children }: { children: ReactNode }) {
  const [ok, setOk] = useState<boolean | null>(null);
  useEffect(() => {
    try {
      setOk(localStorage.getItem("ai-consent") === "1");
    } catch {
      setOk(false);
    }
  }, []);
  if (ok === null) return null;
  if (ok) return <>{children}</>;
  return (
    <div className="mx-auto max-w-md p-6 text-[15px] leading-6">
      <p className="font-semibold">This part of the app uses AI</p>
      <p className="mt-2 text-black/70">
        What you type or upload here is sent to an AI service (through Apiway) to write the answer. Answers can be wrong — use the Report button under an answer if something is off.
      </p>
      <button
        type="button"
        className="mt-4 min-h-11 rounded-full bg-black px-5 text-white"
        onClick={() => {
          try {
            localStorage.setItem("ai-consent", "1");
          } catch {}
          setOk(true);
        }}
      >
        Continue
      </button>
    </div>
  );
}
