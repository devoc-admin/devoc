import {
  getAllCustomers,
  getCustomerById,
  getCustomersByUserId,
  getUserCustomerById,
} from "@dev-oc/data/customers";
import {
  deleteCustomer,
  createCustomer as insertCustomer,
  putCustomerLogo,
} from "@dev-oc/data/customers/mutations";
import { getProjectsByCustomerId } from "@dev-oc/data/projects";
import { notFound } from "next/navigation";
import { cache } from "react";
import { isPng, LOGO_MAX_SIZE } from "@/lib/api/logo-allowed-types";
import { getCurrentUser, requireAdmin } from "@/lib/auth/session";

export const getMyCustomers = cache(async () => {
  const user = await getCurrentUser();

  if (user.type === "admin") {
    return await getAllCustomers();
  }

  return await getCustomersByUserId(user.id);
});

export const getCustomer = cache(async (customerId: string) => {
  const user = await getCurrentUser();
  const id = Number(customerId);

  if (!Number.isInteger(id) || id <= 0) notFound();

  const [customer, projects] = await Promise.all([
    user.type === "admin"
      ? getCustomerById(id)
      : getUserCustomerById(user.id, id),
    getProjectsByCustomerId(id),
  ]);

  // Projects are fetched in parallel but only returned once access is checked
  if (!customer) notFound();

  return { ...customer, projects };
});

// ➕ ==============================
export const CUSTOMER_NAME_MAX_LENGTH = 50;

export type CreateCustomerResult =
  | { ok: true; customer: { id: number; name: string } }
  | { ok: false; error: string };

export async function createCustomer({
  name,
  logo,
}: {
  name: string;
  logo: File;
}): Promise<CreateCustomerResult> {
  await requireAdmin();

  // ✋ The form already checks all of this; the server can't trust it
  const trimmedName = name.trim();
  if (!trimmedName) return { ok: false, error: "Le nom est obligatoire." };
  if (trimmedName.length > CUSTOMER_NAME_MAX_LENGTH)
    return {
      ok: false,
      error: `Le nom dépasse ${CUSTOMER_NAME_MAX_LENGTH} caractères.`,
    };
  if (logo.size === 0 || logo.size > LOGO_MAX_SIZE)
    return { ok: false, error: "Le logo doit faire moins de 2 Mo." };

  // 🔍 Trust the file's bytes, not its name or the browser-reported MIME type
  const header = new Uint8Array(await logo.slice(0, 8).arrayBuffer());
  if (!isPng(header))
    return { ok: false, error: "Le logo doit être un fichier PNG." };

  const customer = await insertCustomer({ name: trimmedName });
  if (!customer) return { ok: false, error: "Le client n’a pas pu être créé." };

  // 🖼️ neon-http has no transactions: if the upload fails, remove the row so no customer is left without a logo
  try {
    await putCustomerLogo(customer.id, logo);
  } catch {
    await deleteCustomer(customer.id);
    return { ok: false, error: "Le logo n’a pas pu être enregistré." };
  }

  return { ok: true, customer };
}
