"use server";

import { redirect } from "next/navigation";

import { deletePersonalData } from "@/lib/phone/delete-data";
import { viewer } from "@/lib/viewer";

export async function deleteAccount() {
  // A guest (the store reviewer on «Anyone with the link») has nothing stored: say done, never an error page.
  const who = await viewer();
  if (who) await deletePersonalData(who.id);
  redirect("/delete-account?done=1");
}
