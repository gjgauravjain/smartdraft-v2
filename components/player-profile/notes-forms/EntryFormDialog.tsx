"use client";

import { useEffect, useState } from "react";
import {
  FormTemplateType,
  PlayerFormEntryType,
} from "@/app/api/type/player-profile";
import {
  FormEntryFieldInput,
  useCreateFormEntry,
  useGetFormTemplates,
  useUpdateFormEntry,
} from "@/app/api/react-query/player-profile";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "sonner";
import { EntryFieldInput } from "./EntryFieldInput";

type EntryFormDialogProps = {
  orgId: string;
  playerId: string;
  open: boolean;
  onClose: () => void;
  entry: PlayerFormEntryType | null;
};

export function EntryFormDialog({
  orgId,
  playerId,
  open,
  onClose,
  entry,
}: EntryFormDialogProps) {
  const templatesQuery = useGetFormTemplates(open);
  const createEntry = useCreateFormEntry(orgId, playerId);
  const updateEntry = useUpdateFormEntry(orgId, playerId);

  const [templateName, setTemplateName] = useState(entry?.name ?? "");
  const [values, setValues] = useState<Record<string, string>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});

  const templates = templatesQuery.data ?? [];
  const template: FormTemplateType | undefined = templates.find(
    (item) => item.name === templateName,
  );

  useEffect(() => {
    if (!open) return;
    setTemplateName(entry?.name ?? "");
    setErrors({});
  }, [open, entry]);

  useEffect(() => {
    if (!template) return;
    if (entry) {
      const next: Record<string, string> = {};
      template.fields.forEach((field) => {
        const existing = entry.fields.find(
          (item) => item.fieldName === field.fieldName,
        );
        next[field.fieldId] = existing?.value != null ? String(existing.value) : "";
      });
      setValues(next);
    } else {
      setValues({});
    }
  }, [template, entry]);

  const handleFieldChange = (fieldId: string, value: string) => {
    setValues((prev) => ({ ...prev, [fieldId]: value }));
    setErrors((prev) => ({ ...prev, [fieldId]: "" }));
  };

  const handleSubmit = async () => {
    if (!template) {
      setErrors({ templateName: "Choose a form." });
      return;
    }

    const nextErrors: Record<string, string> = {};
    template.fields.forEach((field) => {
      if (!field.nullable && !values[field.fieldId]) {
        nextErrors[field.fieldId] = "This field is required.";
      }
    });
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    const fields: FormEntryFieldInput[] = template.fields.map((field) => ({
      id: field.fieldId,
      value: values[field.fieldId] || null,
    }));

    try {
      if (entry) {
        await updateEntry.mutateAsync({ formId: entry.id, fields });
        toast.success("Entry updated");
      } else {
        await createEntry.mutateAsync({ formName: template.name, fields });
        toast.success("Entry added");
      }
      onClose();
    } catch (error) {
      const message =
        (error as { response?: { data?: { detail?: string } } })?.response
          ?.data?.detail ?? "Could not save this entry.";
      setErrors({ form: message });
    }
  };

  const isSubmitting = createEntry.isPending || updateEntry.isPending;

  return (
    <Dialog open={open} onOpenChange={(next) => !next && onClose()}>
      <DialogContent className="w-[480px] max-w-[calc(100vw-2rem)]">
        <DialogHeader>
          <DialogTitle>{entry ? "Edit entry" : "New entry"}</DialogTitle>
        </DialogHeader>

        <div className="flex flex-col gap-3.5 py-2">
          {errors.form && (
            <p className="rounded-md bg-destructive/10 px-3 py-2 text-[12px] text-destructive">
              {errors.form}
            </p>
          )}

          {!entry && (
            <div className="flex flex-col gap-1.5">
              <label className="text-[11.5px] font-bold uppercase tracking-wide text-foreground">
                Form
              </label>
              <Select value={templateName} onValueChange={setTemplateName}>
                <SelectTrigger>
                  <SelectValue placeholder="Choose a form" />
                </SelectTrigger>
                <SelectContent>
                  {templates.map((item) => (
                    <SelectItem key={item.name} value={item.name}>
                      {item.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.templateName && (
                <p className="text-[11px] text-destructive">
                  {errors.templateName}
                </p>
              )}
            </div>
          )}

          {template?.fields.map((field) => (
            <EntryFieldInput
              key={field.fieldId}
              field={field}
              value={values[field.fieldId] ?? ""}
              error={errors[field.fieldId]}
              onChange={(value) => handleFieldChange(field.fieldId, value)}
            />
          ))}
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose} disabled={isSubmitting}>
            Cancel
          </Button>
          <Button onClick={handleSubmit} isLoading={isSubmitting}>
            Save
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
