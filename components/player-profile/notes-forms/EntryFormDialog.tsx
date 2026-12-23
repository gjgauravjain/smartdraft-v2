"use client";

import { Controller } from "react-hook-form";
import { PlayerFormEntryType } from "@/app/api/type/player-profile";
import { FormSelectField } from "@/components/common/fields/FormSelectField";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Form } from "@/components/ui/form";
import { EntryFieldInput } from "./EntryFieldInput";
import { useEntryFormDialogWizard } from "./useEntryFormDialogWizard";

type EntryFormDialogProps = {
  orgId: string;
  playerId: string;
  open: boolean;
  onClose: () => void;
  entry: PlayerFormEntryType | null;
};

export const EntryFormDialog = ({
  orgId,
  playerId,
  open,
  onClose,
  entry,
}: EntryFormDialogProps) => {
  const {
    form,
    template,
    templateOptions,
    templateNameField,
    handleSubmit,
    handleCancel,
    isSubmitting,
  } = useEntryFormDialogWizard({ orgId, playerId, open, onClose, entry });

  return (
    <Dialog open={open} onOpenChange={(next) => !next && handleCancel()}>
      <DialogContent className="w-[480px] max-w-[calc(100vw-2rem)]">
        <DialogHeader>
          <DialogTitle>{entry ? "Edit entry" : "New entry"}</DialogTitle>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={handleSubmit} className="flex flex-col gap-3.5 py-2">
            {!entry && (
              <FormSelectField
                control={form.control}
                name={templateNameField}
                label="Form"
                options={templateOptions}
                placeholder="Choose a form"
              />
            )}

            {template?.fields.map((field) => (
              <Controller
                key={field.fieldId}
                control={form.control}
                name={field.fieldId}
                render={({ field: controllerField, fieldState }) => (
                  <EntryFieldInput
                    field={field}
                    value={controllerField.value ?? ""}
                    error={fieldState.error?.message}
                    onChange={controllerField.onChange}
                  />
                )}
              />
            ))}

            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                onClick={handleCancel}
                disabled={isSubmitting}
              >
                Cancel
              </Button>
              <Button type="submit" isLoading={isSubmitting}>
                Save
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
};
