import apiClient from "@/lib/api-client";
import {
  confirmPlayerImportApiUrl,
  createPlayerImportMergeSelectionsApiUrl,
  getPlayerImportFilesApiUrl,
  getPlayerImportPreviewApiUrl,
} from "@/lib/api-constant";
import { useAuth } from "@/store/useStore";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { PLAYER_DATABASE_LIST_QUERY_KEY } from "./player-database";
import { PlayerImportSelection } from "../type/player-import";
import {
  buildPlayerImportSelectionBody,
  transformPlayerImportConfirmResult,
  transformPlayerImportFiles,
  transformPlayerImportMergePreview,
  transformPlayerImportPreview,
} from "../util/player-import";

export const useGetPlayerImportFiles = (enabled = true) => {
  const { accessToken } = useAuth();

  return useQuery({
    queryKey: ["playerImportFiles"],
    queryFn: async () => {
      const { data } = await apiClient.get(getPlayerImportFilesApiUrl());
      return transformPlayerImportFiles(data);
    },
    enabled: !!accessToken && enabled,
    retry: 0,
  });
};

export const useGetPlayerImportPreview = (
  orgId: string,
  fileName: string,
  enabled = true,
) => {
  const { accessToken } = useAuth();

  return useQuery({
    queryKey: ["playerImportPreview", orgId, fileName],
    queryFn: async () => {
      const { data } = await apiClient.get(
        getPlayerImportPreviewApiUrl(orgId, fileName),
        { suppressErrorToast: true },
      );
      return transformPlayerImportPreview(data);
    },
    enabled: !!accessToken && !!orgId && !!fileName && enabled,
    retry: 0,
  });
};

export const useCreatePlayerImportMergePreview = (
  orgId: string,
  fileName: string,
) => {
  return useMutation({
    mutationFn: async (selections: PlayerImportSelection[]) => {
      const { data } = await apiClient.post(
        createPlayerImportMergeSelectionsApiUrl(orgId, fileName),
        buildPlayerImportSelectionBody(selections),
        { suppressErrorToast: true },
      );
      return transformPlayerImportMergePreview(data);
    },
  });
};

export const useConfirmPlayerImport = (orgId: string, fileName: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (selections: PlayerImportSelection[]) => {
      const { data } = await apiClient.post(
        confirmPlayerImportApiUrl(orgId, fileName),
        buildPlayerImportSelectionBody(selections),
        { suppressErrorToast: true },
      );
      return transformPlayerImportConfirmResult(data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [PLAYER_DATABASE_LIST_QUERY_KEY, orgId],
      });
    },
  });
};
