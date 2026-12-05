import { LegalPage } from "@/lib/phone/legal";
import { deleteAccount } from "./actions";

export const metadata = { title: "Delete account" };

export default async function DeleteAccount({ searchParams }: { searchParams: Promise<{ done?: string }> }) {
  const { done } = await searchParams;
  return (
    <LegalPage title="Delete account">
      {done ? (
        <p>Your account and your data are deleted.</p>
      ) : (
        <>
          <p>This removes your account and everything the app kept about you. It cannot be undone.</p>
          <form action={deleteAccount}>
            <button type="submit" className="mt-2 flex min-h-14 w-full items-center justify-center rounded-2xl bg-red-600 text-[17px] font-medium text-white">
              Delete my account
            </button>
          </form>
        </>
      )}
    </LegalPage>
  );
}
