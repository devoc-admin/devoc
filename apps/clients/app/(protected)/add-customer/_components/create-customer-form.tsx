"use client";

import { cn } from "cn";
import { FileUpload } from "@/components/arc/file-upload/file-upload";
import { Input } from "@/components/arc/input/input";
import { LOGO_ACCEPT, LOGO_MAX_SIZE } from "@/lib/api/logo-allowed-types";
import {
  CreateCustomerProvider,
  useCreateContextForm,
} from "../_contexts/create-customer-context";
import { CreateCustomerButton } from "./create-customer-button";

export function CreateCustomerForm() {
  return (
    <CreateCustomerProvider>
      <CustomerForm>
        <Title />
        <FormContainer>
          <NameInput />
          <LogoInput />
        </FormContainer>
        <CreateCustomerButton />
      </CustomerForm>
    </CreateCustomerProvider>
  );
}

// 📦 ====================================
function CustomerForm({ children }: { children: React.ReactNode }) {
  return (
    <form
      className={cn("flex max-w-120 flex-col gap-y-8")}
      noValidate
      onSubmit={(event) => event.preventDefault()}
    >
      {children}
    </form>
  );
}

// 📦 ====================================
function FormContainer({ children }: { children: React.ReactNode }) {
  return <div className={cn("flex flex-col gap-y-6")}>{children}</div>;
}

// 🆎 ====================================
function Title() {
  return (
    <h2 className="font-heading text-3xl font-semibold">Créer un client</h2>
  );
}

// 🔠 ===================================
function NameInput() {
  const form = useCreateContextForm();
  return (
    <form.Field
      name="name"
      validators={{ onMount: validateName, onChange: validateName }}
    >
      {({ name, state: { value, meta }, handleBlur, handleChange }) => (
        <Input
          error={meta.isTouched ? meta.errors[0] : undefined}
          label="Nom du client"
          maxLength={NAME_MAX_LENGTH}
          name={name}
          onBlur={handleBlur}
          onChange={(event) => handleChange(event.target.value)}
          value={value}
        />
      )}
    </form.Field>
  );
}

const NAME_MAX_LENGTH = 50;

const validateName = ({ value }: { value: string }) => {
  const name = value.trim();
  if (!name) return "Le nom est obligatoire.";
  if (name.length > NAME_MAX_LENGTH)
    return `Le nom ne doit pas dépasser ${NAME_MAX_LENGTH} caractères.`;
};

// 🖼️ ===================================
function LogoInput() {
  const form = useCreateContextForm();
  return (
    <form.Field
      name="logo"
      validators={{ onMount: validateLogo, onChange: validateLogo }}
    >
      {({ handleChange }) => (
        <FileUpload
          accept={LOGO_ACCEPT}
          browseLabel="Chercher"
          description="Charger ici le logo du client au format png"
          label="Logo"
          maxSize={LOGO_MAX_SIZE}
          multiple={false}
          onChange={(files) =>
            handleChange(files.find((item) => !item.error)?.file ?? null)
          }
        />
      )}
    </form.Field>
  );
}

const validateLogo = ({ value }: { value: File | null }) =>
  value ? undefined : "Le logo est obligatoire.";
