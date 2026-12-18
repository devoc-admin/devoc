import { cn } from "cn";
import { Plus as AddCustomerIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { getMyCustomers } from "@/lib/customers";

export function AddCustomerCard() {
  return (
    <Link href={"/add-customer"}>
      <Card>
        <div className="flex flex-col items-center gap-y-4">
          <AddCustomerIcon size={64} />
          <p>Créer un client</p>
        </div>
      </Card>
    </Link>
  );
}

export function CustomerCard({
  customer,
}: {
  customer: Awaited<ReturnType<typeof getMyCustomers>>[number];
}) {
  const { id, name } = customer;
  return (
    <Link href={`/customers/${id}`}>
      <Card>
        <LogoAndNameContainer>
          <CompanyLogo customerId={id} />
          <Title>{name}</Title>
        </LogoAndNameContainer>
      </Card>
    </Link>
  );
}

// 📦
export function Card({ children }: { children: React.ReactNode }) {
  return (
    <div
      className={cn(
        "grid h-65 w-80 place-items-center",
        "cursor-pointer",
        "rounded-2xl",
        "border",
        "transition-transform hover:scale-102 active:scale-99"
      )}
    >
      {children}
    </div>
  );
}

// 📦🆎🖼️
export function LogoAndNameContainer({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col items-center justify-center gap-y-4">
      {children}
    </div>
  );
}

// 🖼️
export function CompanyLogo({ customerId }: { customerId: number }) {
  const imageSrc = `/api/customers/${customerId}/logo`;
  return (
    <Image
      alt=""
      className="size-16 rounded-sm object-contain"
      height={64}
      preload
      src={imageSrc}
      unoptimized
      width={64}
    />
  );
}

// 🆎
export function Title({ children }: { children: React.ReactNode }) {
  return <h2 className="text-xl font-medium">{children}</h2>;
}
