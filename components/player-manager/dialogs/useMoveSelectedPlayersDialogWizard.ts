import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { useReassignAgentPlayers } from "@/app/api/react-query/player-manager";
import { getErrorMessage } from "@/lib/api-client";
import { SelectOption } from "@/components/common/fields/FormSelectField";
import { MovePlayerFormValues, MoveSelectedPlayersTarget } from "./type";
import {
  buildMovePlayerDefaultValues,
  getFieldErrors,
  getResponseStatus,
  movePlayerFormSchema,
} from "./util";

const FIELD_NAME_MAP: Record<string, keyof MovePlayerFormValues> = {
  to_agent_id: "agentId",
  start_date: "startDate",
};

export const useMoveSelectedPlayersDialogWizard = ({
  target,
  agentOptions,
  onSuccess,
}: {
  target: MoveSelectedPlayersTarget;
  agentOptions: SelectOption[];
  onSuccess: () => void;
}) => {
  const form = useForm<MovePlayerFormValues>({
    resolver: zodResolver(movePlayerFormSchema),
    defaultValues: buildMovePlayerDefaultValues(),
  });

  const reassignPlayers = useReassignAgentPlayers();

  const handleSubmit = form.handleSubmit((values) => {
    if (!target) return;

    reassignPlayers.mutate(
      {
        agentId: String(target.agentId),
        payload: {
          toAgentId: Number(values.agentId),
          startDate: values.startDate,
          allocationIds: target.players.map((player) => player.allocationId),
        },
      },
      {
        onSuccess: () => {
          const resolvedAgentName = agentOptions.find(
            (option) => option.value === values.agentId,
          )?.label;
          const count = target.players.length;
          toast.success(
            `${count} player${count === 1 ? "" : "s"} moved to ${resolvedAgentName || "agent"}`,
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
              if (name) {
                form.setError(name, { type: "server", message });
              } else {
                toast.error(message);
              }
            });
            return;
          }

          toast.error(getErrorMessage(error, "Could not move players."));
        },
      },
    );
  });

  return { form, handleSubmit, isSubmitting: reassignPlayers.isPending };
};
