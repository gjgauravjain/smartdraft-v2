import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { useCreateAllocation } from "@/app/api/react-query/player-manager";
import { getErrorMessage } from "@/lib/api-client";
import { SelectOption } from "@/components/common/fields/FormSelectField";
import { MovePlayerFormValues } from "./type";
import {
  buildMovePlayerDefaultValues,
  getFieldErrors,
  getResponseStatus,
  movePlayerFormSchema,
} from "./util";

const FIELD_NAME_MAP: Record<string, keyof MovePlayerFormValues> = {
  agent_id: "agentId",
  start_date: "startDate",
};

export const useMovePlayerDialogWizard = ({
  playerId,
  playerName,
  agentOptions,
  onSuccess,
}: {
  playerId?: number;
  playerName?: string;
  agentOptions: SelectOption[];
  onSuccess: () => void;
}) => {
  const form = useForm<MovePlayerFormValues>({
    resolver: zodResolver(movePlayerFormSchema),
    defaultValues: buildMovePlayerDefaultValues(),
  });

  const createAllocation = useCreateAllocation();

  const handleSubmit = form.handleSubmit((values) => {
    createAllocation.mutate(
      {
        playerId: Number(playerId),
        agentId: Number(values.agentId),
        startDate: values.startDate,
        previousAgentAction: "end_previous",
      },
      {
        onSuccess: () => {
          const resolvedAgentName = agentOptions.find(
            (option) => option.value === values.agentId,
          )?.label;
          toast.success(
            `${playerName || "Player"} moved to ${resolvedAgentName || "agent"}`,
          );
          form.reset(buildMovePlayerDefaultValues());
          onSuccess();
        },
        onError: (error) => {
          const status = getResponseStatus(error);

          if (status === 400) {
            const fieldErrors = getFieldErrors(error);
            Object.entries(fieldErrors).forEach(([field, message]) => {
              const name = FIELD_NAME_MAP[field];
              if (name) form.setError(name, { type: "server", message });
            });
            return;
          }

          toast.error(getErrorMessage(error, "Could not move player."));
        },
      },
    );
  });

  return { form, handleSubmit, isSubmitting: createAllocation.isPending };
};
