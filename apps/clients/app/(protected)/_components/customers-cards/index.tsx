import { RevealWhenImagesReady } from "@/components/reveal-when-images-ready";
import { getCurrentUser } from "@/lib/auth/session";
import { getMyCustomers } from "@/lib/customers";
import { AddCustomerCard, CustomerCard } from "../customer-card";

export async function CustomersCards() {
  const [user, customers] = await Promise.all([
    getCurrentUser(),
    getMyCustomers(),
  ]);
  const isAdmin = user.type === "admin";

  return (
    <RevealWhenImagesReady>
      <Container>
        {customers.map((customer) => (
          <CustomerCard customer={customer} key={customer.id} />
        ))}
        {isAdmin && <AddCustomerCard />}
      </Container>
    </RevealWhenImagesReady>
  );
}

// 📦
export function Container({ children }: { children: React.ReactNode }) {
  return (
    <div className="@container">
      <div className="flex flex-wrap gap-6 @max-[41.5rem]:justify-center">
        {children}
      </div>
    </div>
  );
}
