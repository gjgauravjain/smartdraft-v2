import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { useCreateAgency } from "@/app/api/react-query/player-manager";
import { getErrorMessage } from "@/lib/api-client";
import { AgencyFormValues } from "./type";
import { AGENCY_FORM_DEFAULT_VALUES, agencyFormSchema, getFieldErrors } from "./util";

const FIELD_NAME_MAP: Record<string, keyof AgencyFormValues> = {
  name: "name",
  phone: "phone",
  email: "email",
  website: "website",
};

export const useAgencyFormDialogWizard = ({
  onSuccess,
}: {
  onSuccess: () => void;
}) => {
  const form = useForm<AgencyFormValues>({
    resolver: zodResolver(agencyFormSchema),
    defaultValues: AGENCY_FORM_DEFAULT_VALUES,
  });

  const createAgency = useCreateAgency();

  const handleSubmit = form.handleSubmit((values) => {
    createAgency.mutate(
      {
        name: values.name,
        phone: values.phone || undefined,
        email: values.email || undefined,
        website: values.website || undefined,
      },
      {
        onSuccess: () => {
          toast.success(`${values.name} added`);
          form.reset(AGENCY_FORM_DEFAULT_VALUES);
          onSuccess();
        },
        onError: (error) => {
          const fieldErrors = getFieldErrors(error);
          const hadFieldErrors = Object.keys(fieldErrors).length > 0;

          Object.entries(fieldErrors).forEach(([field, message]) => {
            const name = FIELD_NAME_MAP[field];
            if (name) form.setError(name, { type: "server", message });
          });

          if (!hadFieldErrors) {
            toast.error(getErrorMessage(error, "Could not save agency."));
          }
        },
      },
    );
  });

  return {
    form,
    handleSubmit,
    isSubmitting: createAgency.isPending,
  };
};
