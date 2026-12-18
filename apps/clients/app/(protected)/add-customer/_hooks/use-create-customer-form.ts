import { useForm } from "@tanstack/react-form";
import { createCustomerAction } from "../actions";

export function useCreateCustomerForm() {
  const form = useForm({
    defaultValues,
    onSubmit: async ({ value }) => {
      if (!value.logo) throw new Error("Le logo est obligatoire.");

      // 📝
      const formData = new FormData();
      formData.set("name", value.name);
      formData.set("logo", value.logo);

      // ⬆️
      const result = await createCustomerAction(formData);

      // 🔴
      if (result?.error) throw new Error(result.error);
    },
  });

  return form;
}

// 🗿 ==============================
export interface FormValues {
  logo: File | null;
  name: string;
}

const defaultValues: FormValues = {
  name: "",
  logo: null,
};
