import { useEffect, useMemo } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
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
import { getTemplateLabel } from "./util";

const TEMPLATE_NAME_FIELD = "__templateName";

type EntryFormValues = Record<string, string>;

type UseEntryFormDialogWizardArgs = {
  orgId: string;
  playerId: string;
  open: boolean;
  onClose: () => void;
  entry: PlayerFormEntryType | null;
};

export const useEntryFormDialogWizard = ({
  orgId,
  playerId,
  open,
  onClose,
  entry,
}: UseEntryFormDialogWizardArgs) => {
  const templatesQuery = useGetFormTemplates(open);
  const createEntry = useCreateFormEntry(orgId, playerId);
  const updateEntry = useUpdateFormEntry(orgId, playerId);

  const templates = templatesQuery.data ?? [];

  const form = useForm<EntryFormValues>({
    defaultValues: { [TEMPLATE_NAME_FIELD]: entry?.name ?? "" },
  });

  const templateName = form.watch(TEMPLATE_NAME_FIELD);
  const template: FormTemplateType | undefined = templates.find(
    (item) => item.name === templateName,
  );

  useEffect(() => {
    if (!open) return;
    form.reset({ [TEMPLATE_NAME_FIELD]: entry?.name ?? "" });
  }, [open, entry]);

  useEffect(() => {
    if (!template) return;
    const next: EntryFormValues = { [TEMPLATE_NAME_FIELD]: template.name };
    template.fields.forEach((field) => {
      const existing = entry?.fields.find(
        (item) => item.fieldName === field.fieldId,
      );
      next[field.fieldId] = existing?.value != null ? String(existing.value) : "";
    });
    form.reset(next);
  }, [template, entry]);

  const handleSubmit = (values: EntryFormValues) => {
    if (!template) {
      form.setError(TEMPLATE_NAME_FIELD, { message: "Choose a form." });
      return;
    }

    let hasError = false;
    template.fields.forEach((field) => {
      if (!field.nullable && !values[field.fieldId]) {
        form.setError(field.fieldId, { message: "This field is required." });
        hasError = true;
      }
    });
    if (hasError) return;

    const fields: FormEntryFieldInput[] = template.fields.map((field) => ({
      id: field.fieldId,
      value: values[field.fieldId] || null,
    }));

    const mutation = entry
      ? updateEntry.mutateAsync({ formId: entry.id, fields })
      : createEntry.mutateAsync({ formName: template.name, fields });

    mutation
      .then(() => {
        toast.success(entry ? "Entry updated" : "Entry added");
        onClose();
      })
      .catch((error) => {
        const message =
          (error as { response?: { data?: { detail?: string } } })?.response
            ?.data?.detail ?? "Could not save this entry.";
        toast.error(message);
      });
  };

  const handleCancel = () => {
    form.reset({ [TEMPLATE_NAME_FIELD]: entry?.name ?? "" });
    onClose();
  };

  const templateOptions = useMemo(
    () =>
      templates.map((item) => ({
        label: getTemplateLabel(item.name),
        value: item.name,
      })),
    [templates],
  );

  return {
    form,
    template,
    templateOptions,
    templateNameField: TEMPLATE_NAME_FIELD,
    handleSubmit: form.handleSubmit(handleSubmit),
    handleCancel,
    isSubmitting: createEntry.isPending || updateEntry.isPending,
  };
};
