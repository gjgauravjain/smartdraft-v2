import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import apiClient from "@/lib/api-client";
import {
  createAllocationListApiUrl,
  createPlayerAgencyApiUrl,
  createPlayerManagerAgencyApiUrl,
  deletePlayerAgencyApiUrl,
  deletePlayerManagerAgencyApiUrl,
  getManagementDirectoryApiUrl,
  moveAgentAgencyApiUrl,
  reassignAgentPlayersApiUrl,
  reassignCompanyAgentsApiUrl,
  updateAllocationListApiUrl,
  updatePlayerAgencyApiUrl,
  updatePlayerManagerAgencyApiUrl,
} from "@/lib/api-constant";
import { useAuth, useAppState } from "@/store/useStore";
import {
  AgencyPayload,
  AgentPayload,
  CreateAllocationPayload,
  DirectoryFilterParams,
  MoveAgentAgencyPayload,
  ReassignAgentsPayload,
  ReassignPlayersPayload,
  UpdateAllocationPayload,
} from "@/app/api/type/player-manager";
import {
  transformAgencyPayload,
  transformAgentPayload,
  transformCreateAllocationPayload,
  transformDirectoryFilterParams,
  transformDirectoryResponse,
  transformMoveAgentAgencyPayload,
  transformReassignAgentsPayload,
  transformReassignPlayersPayload,
  transformUpdateAllocationPayload,
} from "@/app/api/util/player-manager";

export const PLAYER_MANAGER_DIRECTORY_QUERY_KEY = "player-manager-directory";

export const useGetDirectory = (filters: DirectoryFilterParams) => {
  const { accessToken } = useAuth();
  const { currentOrganisation } = useAppState();

  return useQuery({
    queryKey: [PLAYER_MANAGER_DIRECTORY_QUERY_KEY, currentOrganisation, filters],
    queryFn: async () => {
      const { data } = await apiClient.get(
        getManagementDirectoryApiUrl(
          currentOrganisation,
          transformDirectoryFilterParams(filters),
        ),
      );
      return transformDirectoryResponse(data);
    },
    enabled: !!accessToken && !!currentOrganisation,
    retry: 0,
  });
};

export const useInvalidateDirectory = () => {
  const queryClient = useQueryClient();
  return () =>
    queryClient.invalidateQueries({
      queryKey: [PLAYER_MANAGER_DIRECTORY_QUERY_KEY],
      refetchType: "all",
    });
};

export const useCreateAllocation = () => {
  const { currentOrganisation } = useAppState();
  const invalidate = useInvalidateDirectory();

  return useMutation({
    mutationFn: async (payload: CreateAllocationPayload) => {
      const { data } = await apiClient.post(
        createAllocationListApiUrl(currentOrganisation),
        transformCreateAllocationPayload(payload),
      );
      return data;
    },
    onSuccess: invalidate,
  });
};

export const useUpdateAllocation = () => {
  const { currentOrganisation } = useAppState();
  const invalidate = useInvalidateDirectory();

  return useMutation({
    mutationFn: async ({
      allocationId,
      payload,
    }: {
      allocationId: string;
      payload: UpdateAllocationPayload;
    }) => {
      const { data } = await apiClient.put(
        updateAllocationListApiUrl(currentOrganisation, allocationId),
        transformUpdateAllocationPayload(payload),
      );
      return data;
    },
    onSuccess: invalidate,
  });
};

export const useReassignAgentPlayers = () => {
  const { currentOrganisation } = useAppState();
  const invalidate = useInvalidateDirectory();

  return useMutation({
    mutationFn: async ({
      agentId,
      payload,
    }: {
      agentId: string;
      payload: ReassignPlayersPayload;
    }) => {
      const { data } = await apiClient.post(
        reassignAgentPlayersApiUrl(currentOrganisation, agentId),
        transformReassignPlayersPayload(payload),
      );
      return data;
    },
    onSuccess: invalidate,
  });
};

export const useMoveAgentAgency = () => {
  const { currentOrganisation } = useAppState();
  const invalidate = useInvalidateDirectory();

  return useMutation({
    mutationFn: async ({
      agentId,
      payload,
    }: {
      agentId: string;
      payload: MoveAgentAgencyPayload;
    }) => {
      const { data } = await apiClient.post(
        moveAgentAgencyApiUrl(currentOrganisation, agentId),
        transformMoveAgentAgencyPayload(payload),
      );
      return data;
    },
    onSuccess: invalidate,
  });
};

export const useReassignCompanyAgents = () => {
  const { currentOrganisation } = useAppState();
  const invalidate = useInvalidateDirectory();

  return useMutation({
    mutationFn: async ({
      companyId,
      payload,
    }: {
      companyId: string;
      payload: ReassignAgentsPayload;
    }) => {
      const { data } = await apiClient.post(
        reassignCompanyAgentsApiUrl(currentOrganisation, companyId),
        transformReassignAgentsPayload(payload),
      );
      return data;
    },
    onSuccess: invalidate,
  });
};

export const useCreateAgency = () => {
  const { currentOrganisation } = useAppState();
  const invalidate = useInvalidateDirectory();

  return useMutation({
    mutationFn: async (payload: AgencyPayload) => {
      const { data } = await apiClient.post(
        createPlayerAgencyApiUrl(currentOrganisation),
        transformAgencyPayload(payload),
      );
      return data;
    },
    onSuccess: invalidate,
  });
};

export const useUpdateAgency = () => {
  const { currentOrganisation } = useAppState();
  const invalidate = useInvalidateDirectory();

  return useMutation({
    mutationFn: async ({
      companyId,
      payload,
    }: {
      companyId: string;
      payload: AgencyPayload;
    }) => {
      const { data } = await apiClient.put(
        updatePlayerAgencyApiUrl(currentOrganisation, companyId),
        transformAgencyPayload(payload),
      );
      return data;
    },
    onSuccess: invalidate,
  });
};

export const useDeleteAgency = () => {
  const { currentOrganisation } = useAppState();
  const invalidate = useInvalidateDirectory();

  return useMutation({
    mutationFn: async (companyId: string) => {
      const { data } = await apiClient.delete(
        `${deletePlayerAgencyApiUrl(currentOrganisation, companyId)}?check_links=true`,
      );
      return data;
    },
    onSuccess: invalidate,
  });
};

export const useCreateAgent = () => {
  const { currentOrganisation } = useAppState();
  const invalidate = useInvalidateDirectory();

  return useMutation({
    mutationFn: async (payload: AgentPayload) => {
      const { data } = await apiClient.post(
        createPlayerManagerAgencyApiUrl(currentOrganisation),
        transformAgentPayload(payload),
      );
      return data;
    },
    onSuccess: invalidate,
  });
};

export const useUpdateAgent = () => {
  const { currentOrganisation } = useAppState();
  const invalidate = useInvalidateDirectory();

  return useMutation({
    mutationFn: async ({
      agentId,
      payload,
    }: {
      agentId: string;
      payload: AgentPayload;
    }) => {
      const { data } = await apiClient.put(
        updatePlayerManagerAgencyApiUrl(currentOrganisation, agentId),
        transformAgentPayload(payload),
      );
      return data;
    },
    onSuccess: invalidate,
  });
};

export const useDeleteAgent = () => {
  const { currentOrganisation } = useAppState();
  const invalidate = useInvalidateDirectory();

  return useMutation({
    mutationFn: async (agentId: string) => {
      const { data } = await apiClient.delete(
        `${deletePlayerManagerAgencyApiUrl(currentOrganisation, agentId)}?check_links=true`,
      );
      return data;
    },
    onSuccess: invalidate,
  });
};
