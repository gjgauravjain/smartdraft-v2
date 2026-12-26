"use client";

import { Controller } from "react-hook-form";
import { PlayerFormEntryType } from "@/app/api/type/player-profile";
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
import { getTemplateLabel } from "./util";

type EntryFormDialogProps = {
  orgId: string;
  playerId: string;
  open: boolean;
  onClose: () => void;
  entry: PlayerFormEntryType | null;
  templateName: string | null;
};

const getDialogTitle = (
  entry: PlayerFormEntryType | null,
  templateName: string | null,
): string => {
  const name = entry?.name ?? templateName;
  if (!name) return "New entry";
  const label = getTemplateLabel(name).toLowerCase();
  return entry ? `Edit ${label}` : `New ${label}`;
};

export const EntryFormDialog = ({
  orgId,
  playerId,
  open,
  onClose,
  entry,
  templateName,
}: EntryFormDialogProps) => {
  const { form, template, handleSubmit, handleCancel, isSubmitting } =
    useEntryFormDialogWizard({
      orgId,
      playerId,
      open,
      onClose,
      entry,
      templateName,
    });

  return (
    <Dialog open={open} onOpenChange={(next) => !next && handleCancel()}>
      <DialogContent className="w-[480px] max-w-[calc(100vw-2rem)]">
        <DialogHeader>
          <DialogTitle>{getDialogTitle(entry, templateName)}</DialogTitle>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={handleSubmit} className="flex flex-col gap-3.5 py-2">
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
