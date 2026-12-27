import apiClient from "@/lib/api-client";
import {
  createOrganisationPlayerApiUrl,
  deleteOrganisationPlayerApiUrl,
  getPlayerDatabaseListApiUrl,
  getPlayerDatabaseOptionsApiUrl,
  getPlayerDetailsApiUrl,
  updateOrganisationPlayerApiUrl,
} from "@/lib/api-constant";
import { useAuth } from "@/store/useStore";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { PlayerDatabaseListParams } from "../type/player-database";
import {
  buildPlayerDatabaseListQueryString,
  transformPlayerDatabaseDetails,
  transformPlayerDatabaseList,
  transformPlayerDatabaseOptions,
} from "../util/player-database";

export const PLAYER_DATABASE_LIST_QUERY_KEY = "playerDatabaseList";

export const useGetPlayerDatabaseList = (
  orgId: string,
  params: PlayerDatabaseListParams,
  enabled = true,
) => {
  const { accessToken } = useAuth();
  const queryString = buildPlayerDatabaseListQueryString(params);

  return useQuery({
    queryKey: [PLAYER_DATABASE_LIST_QUERY_KEY, orgId, queryString],
    queryFn: async () => {
      const { data } = await apiClient.get(
        getPlayerDatabaseListApiUrl(orgId, queryString),
        { suppressErrorToast: true },
      );
      return transformPlayerDatabaseList(data);
    },
    enabled: !!accessToken && !!orgId && enabled,
    retry: 0,
  });
};

export const useGetPlayerDatabaseOptions = (orgId: string, enabled = true) => {
  const { accessToken } = useAuth();

  return useQuery({
    queryKey: ["playerDatabaseOptions", orgId],
    queryFn: async () => {
      const { data } = await apiClient.get(
        getPlayerDatabaseOptionsApiUrl(orgId),
      );
      return transformPlayerDatabaseOptions(data);
    },
    enabled: !!accessToken && !!orgId && enabled,
    staleTime: 10 * 60 * 1000,
  });
};

export const useGetPlayerDatabaseDetails = (
  orgId: string,
  playerId: string,
  enabled = true,
) => {
  const { accessToken } = useAuth();

  return useQuery({
    queryKey: ["playerDatabaseDetails", orgId, playerId],
    queryFn: async () => {
      const { data } = await apiClient.get(
        getPlayerDetailsApiUrl(orgId, playerId),
        { suppressErrorToast: true },
      );
      return transformPlayerDatabaseDetails(data);
    },
    enabled: !!accessToken && !!orgId && !!playerId && enabled,
    retry: 0,
  });
};

export const useCreatePlayerDatabasePlayer = (orgId: string) => {
  return useMutation({
    mutationFn: async (body: Record<string, unknown>) => {
      const { data } = await apiClient.post(
        createOrganisationPlayerApiUrl(orgId),
        body,
        { suppressErrorToast: true },
      );
      return transformPlayerDatabaseDetails(data);
    },
  });
};

export const useUpdatePlayerDatabasePlayer = (
  orgId: string,
  playerId: string,
) => {
  return useMutation({
    mutationFn: async (body: Record<string, unknown>) => {
      const { data } = await apiClient.put(
        updateOrganisationPlayerApiUrl(orgId, playerId),
        body,
        { suppressErrorToast: true },
      );
      return transformPlayerDatabaseDetails(data);
    },
  });
};

export type UpdatePlayerPositionInput = {
  playerId: number;
  field: "position" | "secondary_position";
  value: string | null;
};

export const useUpdatePlayerDatabasePosition = (orgId: string) => {
  return useMutation({
    mutationFn: async ({ playerId, field, value }: UpdatePlayerPositionInput) => {
      const { data } = await apiClient.put(
        updateOrganisationPlayerApiUrl(orgId, String(playerId)),
        { [field]: value },
        { suppressErrorToast: true },
      );
      return data;
    },
  });
};

export const useDeletePlayerDatabaseRow = (orgId: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (playerId: number) => {
      const { data } = await apiClient.delete(
        deleteOrganisationPlayerApiUrl(orgId, String(playerId)),
      );
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [PLAYER_DATABASE_LIST_QUERY_KEY, orgId],
      });
    },
  });
};
