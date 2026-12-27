"use client";

import { useEffect, useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { toast } from "sonner";
import { useQueryClient } from "@tanstack/react-query";
import {
  PLAYER_DATABASE_LIST_QUERY_KEY,
  useCreatePlayerDatabasePlayer,
  useGetPlayerDatabaseDetails,
  useGetPlayerDatabaseOptions,
  useUpdatePlayerDatabasePlayer,
} from "@/app/api/react-query/player-database";
import { PlayerDatabaseDetails } from "@/app/api/type/player-database";
import { useCapabilities } from "@/lib/capabilities";
import { PlayerDatabaseAddEditTabId, PlayerDetailsFormValues } from "./type";
import {
  DETAILS_SCHEMA,
  buildCreatePlayerPayload,
  buildUpdatePlayerPayload,
  mapPlayerSaveError,
  toDetailsFormValues,
} from "./util";

type UseAddEditPlayerWizardArgs = {
  orgId: string;
  playerId: string | null;
  onClose: () => void;
};

export const useAddEditPlayerWizard = ({
  orgId,
  playerId,
  onClose,
}: UseAddEditPlayerWizardArgs) => {
  const isEditInitially = !!playerId;
  const queryClient = useQueryClient();

  const { canChange } = useCapabilities();
  const canChangePlayers = canChange("players");

  const [activeTab, setActiveTab] = useState<PlayerDatabaseAddEditTabId>("details");
  const [topError, setTopError] = useState("");
  const [savedPlayerId, setSavedPlayerId] = useState(playerId ?? "");
  const [savedPlayer, setSavedPlayer] = useState<PlayerDatabaseDetails | null>(
    null,
  );

  const optionsQuery = useGetPlayerDatabaseOptions(orgId, true);
  const detailsQuery = useGetPlayerDatabaseDetails(
    orgId,
    savedPlayerId,
    isEditInitially,
  );
  const createMutation = useCreatePlayerDatabasePlayer(orgId);
  const updateMutation = useUpdatePlayerDatabasePlayer(orgId, savedPlayerId);

  const currentPlayer = savedPlayer ?? detailsQuery.data ?? null;
  const baseline = useMemo(
    () => toDetailsFormValues(currentPlayer),
    [currentPlayer],
  );
  const displayName = currentPlayer?.displayName ?? "";

  const form = useForm<PlayerDetailsFormValues>({
    resolver: yupResolver(DETAILS_SCHEMA),
    defaultValues: toDetailsFormValues(null),
  });

  useEffect(() => {
    if (!detailsQuery.data) return;
    form.reset(toDetailsFormValues(detailsQuery.data));
  }, [detailsQuery.data]);

  const refreshPlayerList = () =>
    queryClient.invalidateQueries({
      queryKey: [PLAYER_DATABASE_LIST_QUERY_KEY, orgId],
    });

  const handleSubmit = (values: PlayerDetailsFormValues) => {
    setTopError("");

    if (!savedPlayerId) {
      createMutation.mutate(buildCreatePlayerPayload(values), {
        onSuccess: (player) => {
          toast.success("Player added");
          setSavedPlayerId(String(player.id));
          setSavedPlayer(player);
          form.reset(toDetailsFormValues(player));
          refreshPlayerList();
        },
        onError: (error) => {
          const { field, message } = mapPlayerSaveError(error);
          if (field) {
            form.setError(field, { message });
            return;
          }
          setTopError(message);
        },
      });
      return;
    }

    const payload = buildUpdatePlayerPayload(values, baseline);
    if (!Object.keys(payload).length) return;

    updateMutation.mutate(payload, {
      onSuccess: (player) => {
        toast.success("Player updated");
        setSavedPlayer(player);
        form.reset(toDetailsFormValues(player));
        refreshPlayerList();
      },
      onError: (error) => {
        const { field, message } = mapPlayerSaveError(error);
        if (field) {
          form.setError(field, { message });
          return;
        }
        setTopError(message);
      },
    });
  };

  return {
    orgId,
    playerId: savedPlayerId,
    isEdit: !!savedPlayerId,
    displayName,
    canChangePlayers,
    activeTab,
    setActiveTab,
    form,
    handleSubmit: form.handleSubmit(handleSubmit),
    handleCancel: onClose,
    topError,
    isLoadingDetails: isEditInitially && detailsQuery.isLoading,
    loadFailed: isEditInitially && detailsQuery.isError,
    refetchDetails: detailsQuery.refetch,
    options: optionsQuery.data ?? null,
    isSaving: createMutation.isPending || updateMutation.isPending,
  };
};
