"use client";
import { createContext, use } from "react";
import { useCreateCustomerForm } from "../_hooks/use-create-customer-form";

const CreateCustomerContext = createContext<CreateCustomerContextType | null>(
  null
);

export function CreateCustomerProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const form = useCreateCustomerForm();
  return <CreateCustomerContext value={form}>{children}</CreateCustomerContext>;
}

// 🪝 ==============================
export const useCreateContextForm = () => {
  const context = use(CreateCustomerContext);
  if (!context)
    throw new Error(
      "useAddContextForm must be used within <AddCustomerProvider>"
    );
  return context;
};

// 🗿 ==============================
type CreateCustomerContextType = ReturnType<typeof useCreateCustomerForm>;
