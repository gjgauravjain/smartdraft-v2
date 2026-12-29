import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { useCreateAllocation } from "@/app/api/react-query/player-manager";
import { PreviousAgentAction } from "@/app/api/type/player-manager";
import { transformPreviousAgentOpenResponse } from "@/app/api/util/player-manager";
import { getErrorMessage } from "@/lib/api-client";
import { SelectOption } from "@/components/common/fields/FormSelectField";
import { AddPlayerDialogMode, AddPlayerFormValues, AskState } from "./type";
import {
  addPlayerFormSchema,
  buildAddPlayerDefaultValues,
  getFieldErrors,
  getResponseCode,
  getResponseStatus,
} from "./util";

const FIELD_NAME_MAP: Record<string, keyof AddPlayerFormValues> = {
  player_id: "playerId",
  agent_id: "agentId",
  start_date: "startDate",
};

export const useAddPlayerDialogWizard = ({
  mode,
  agentId,
  agentName,
  playerId,
  playerName,
  agentOptions,
  onSuccess,
}: {
  mode: AddPlayerDialogMode;
  agentId?: number;
  agentName?: string;
  playerId?: number;
  playerName?: string;
  agentOptions: SelectOption[];
  onSuccess: () => void;
}) => {
  const form = useForm<AddPlayerFormValues>({
    resolver: zodResolver(addPlayerFormSchema),
    defaultValues: buildAddPlayerDefaultValues({ agentId, playerId, playerName }),
  });

  const [ask, setAsk] = useState<AskState>(null);
  const createAllocation = useCreateAllocation();

  const applyFieldErrors = (error: unknown) => {
    const fieldErrors = getFieldErrors(error);
    Object.entries(fieldErrors).forEach(([field, message]) => {
      const name = FIELD_NAME_MAP[field];
      if (name) form.setError(name, { type: "server", message });
    });
  };

  const submit = (previousAgentAction: "ask" | "end_previous" | "keep_previous") => {
    const values = form.getValues();

    createAllocation.mutate(
      {
        playerId: Number(values.playerId),
        agentId: Number(values.agentId),
        startDate: values.startDate,
        previousAgentAction,
      },
      {
        onSuccess: () => {
          const resolvedAgentName =
            mode === "addPlayerToAgent"
              ? agentName
              : agentOptions.find((option) => option.value === values.agentId)
                  ?.label;
          const resolvedPlayerName =
            mode === "addAgentForPlayer" ? playerName : values.playerName;

          toast.success(
            `${resolvedPlayerName || "Player"} added to ${resolvedAgentName || "agent"}`,
          );
          setAsk(null);
          onSuccess();
        },
        onError: (error) => {
          const status = getResponseStatus(error);
          const code = getResponseCode(error);

          if (status === 409 && code === "PREVIOUS_AGENT_OPEN") {
            const data = (error as { response?: { data?: Record<string, unknown> } })
              .response?.data;
            if (data) {
              const open = transformPreviousAgentOpenResponse(data);
              setAsk({ heading: open.heading, options: open.options, pick: null });
            }
            return;
          }

          if (status === 400) {
            applyFieldErrors(error);
            return;
          }

          toast.error(getErrorMessage(error, "Could not save."));
        },
      },
    );
  };

  const handleSubmit = form.handleSubmit(() => {
    if (ask) {
      if (!ask.pick) return;
      submit(ask.pick);
      return;
    }
    submit("ask");
  });

  const pickAskOption = (action: PreviousAgentAction) => {
    setAsk((prev) => (prev ? { ...prev, pick: action } : prev));
  };

  const goBackToForm = () => setAsk(null);

  return {
    form,
    ask,
    pickAskOption,
    goBackToForm,
    handleSubmit,
    isSubmitting: createAllocation.isPending,
  };
};
