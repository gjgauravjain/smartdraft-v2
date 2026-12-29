import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { useCreateAgent } from "@/app/api/react-query/player-manager";
import { getErrorMessage } from "@/lib/api-client";
import { AgentFormValues } from "./type";
import { agentFormSchema, buildAgentFormDefaultValues, getFieldErrors } from "./util";

const FIELD_NAME_MAP: Record<string, keyof AgentFormValues> = {
  company_id: "companyId",
  first_name: "firstName",
  last_name: "lastName",
  position: "position",
  phone: "phone",
  email: "email",
  start_date: "startDate",
  end_date: "endDate",
};

export const useAgentFormDialogWizard = ({
  companyId,
  onSuccess,
}: {
  companyId?: string;
  onSuccess: () => void;
}) => {
  const form = useForm<AgentFormValues>({
    resolver: zodResolver(agentFormSchema),
    defaultValues: buildAgentFormDefaultValues(companyId),
  });

  const createAgent = useCreateAgent();

  const handleSubmit = form.handleSubmit((values) => {
    createAgent.mutate(
      {
        companyId: Number(values.companyId),
        firstName: values.firstName,
        lastName: values.lastName,
        position: values.position || undefined,
        phone: values.phone || undefined,
        email: values.email || undefined,
        startDate: values.startDate || undefined,
        endDate: values.endDate || undefined,
      },
      {
        onSuccess: () => {
          toast.success(
            `${[values.firstName, values.lastName].filter(Boolean).join(" ")} added`,
          );
          form.reset(buildAgentFormDefaultValues(companyId));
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
            toast.error(getErrorMessage(error, "Could not save agent."));
          }
        },
      },
    );
  });

  return {
    form,
    handleSubmit,
    isSubmitting: createAgent.isPending,
  };
};
