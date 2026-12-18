"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createCustomer } from "@/lib/customers";

export async function createCustomerAction(
  formData: FormData
): Promise<{ error: string } | undefined> {
  const name = formData.get("name");
  const logo = formData.get("logo");

  // 🔴
  if (typeof name !== "string" || !(logo instanceof File))
    return { error: "Formulaire invalide." };

  // ⬆️
  const result = await createCustomer({ name, logo });
  if (!result.ok) return { error: result.error };

  // 🔄 The customers list on the home page now has one more card
  revalidatePath("/");
  redirect("/");
}
