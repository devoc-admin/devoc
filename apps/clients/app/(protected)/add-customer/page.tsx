import { requireAdmin } from "@/lib/auth/session";
import { CreateCustomerForm } from "./_components/create-customer-form";

export default async function AddCustomerPage() {
  await requireAdmin();

  return <CreateCustomerForm />;
}
