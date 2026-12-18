import { db } from "@dev-oc/data/db";
import type { NewCustomer } from "@dev-oc/data/db/schema";
import { customers } from "@dev-oc/data/db/schema";
import { put } from "@vercel/blob";
import { eq } from "drizzle-orm";

type CreateCustomerInput = Pick<NewCustomer, "name">;

export async function createCustomer({ name }: CreateCustomerInput) {
  const [customer] = await db
    .insert(customers)
    .values({ name })
    .returning({ id: customers.id, name: customers.name });
  return customer;
}

export async function deleteCustomer(customerId: number) {
  await db.delete(customers).where(eq(customers.id, customerId));
}

export async function putCustomerLogo(customerId: number, logo: Blob) {
  return await put(`customers/${customerId}/logo.png`, logo, {
    access: "private",
    allowOverwrite: true,
    contentType: "image/png",
  });
}
