"use client";
import { useState } from "react";
import { ActionButton } from "@/components/arc/action-button/action-button";
import { useCreateContextForm } from "../_contexts/create-customer-context";

export function CreateCustomerButton() {
  const form = useCreateContextForm();
  const [error, setError] = useState<string | null>(null);

  const createCustomer = async () => {
    setError(null);
    await form.handleSubmit();
  };

  const showError = (cause: unknown) =>
    setError(
      cause instanceof Error ? cause.message : "Une erreur est survenue."
    );

  return (
    <div className="flex flex-col gap-y-3">
      <form.Subscribe
        selector={({ canSubmit, isSubmitting }) => canSubmit || isSubmitting}
      >
        {(canSubmit) => (
          <ActionButton
            disabled={!canSubmit}
            label="Créer"
            onAction={createCustomer}
            onActionError={showError}
            pendingLabel="Création…"
            successLabel="Créé"
            type="submit"
          />
        )}
      </form.Subscribe>
      {error && (
        <p className="text-destructive text-sm" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
