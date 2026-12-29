import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import {
  useInvalidateDirectory,
  useUpdateAllocation,
} from "@/app/api/react-query/player-manager";
import { getErrorMessage } from "@/lib/api-client";
import { RemoveFromAgentFormValues, RemoveFromAgentTarget } from "./type";
import {
  buildRemoveFromAgentDefaultValues,
  getFieldErrors,
  getResponseStatus,
  removeFromAgentFormSchema,
} from "./util";

export const useRemoveFromAgentDialogWizard = ({
  target,
  onSuccess,
}: {
  target: RemoveFromAgentTarget;
  onSuccess: () => void;
}) => {
  const form = useForm<RemoveFromAgentFormValues>({
    resolver: zodResolver(removeFromAgentFormSchema),
    defaultValues: buildRemoveFromAgentDefaultValues(),
  });

  const updateAllocation = useUpdateAllocation();
  const invalidate = useInvalidateDirectory();

  const handleSubmit = form.handleSubmit((values) => {
    if (!target) return;

    updateAllocation.mutate(
      {
        allocationId: String(target.allocationId),
        payload: {
          playerId: target.playerId,
          agentId: target.agentId,
          startDate: target.startDate ?? values.endDate,
          endDate: values.endDate,
        },
      },
      {
        onSuccess: () => {
          toast.success(`${target.playerName} removed from agent`);
          form.reset(buildRemoveFromAgentDefaultValues());
          onSuccess();
        },
        onError: (error) => {
          const status = getResponseStatus(error);

          if (status === 400) {
            const fieldErrors = getFieldErrors(error);
            if (fieldErrors.end_date) {
              form.setError("endDate", {
                type: "server",
                message: fieldErrors.end_date,
              });
            }
            return;
          }

          if (status === 404) {
            toast.error(getErrorMessage(error, "Not found."));
            invalidate();
            onSuccess();
            return;
          }

          toast.error(getErrorMessage(error, "Could not remove player."));
        },
      },
    );
  });

  return { form, handleSubmit, isSubmitting: updateAllocation.isPending };
};
