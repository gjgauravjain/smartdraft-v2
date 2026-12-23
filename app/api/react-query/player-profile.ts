import apiClient from "@/lib/api-client";
import {
  createFormPlayerTimelineApiUrl,
  createPlayerAccoladeApiUrl,
  createPlayerContractApiUrl,
  createPlayerElegibilityApiUrl,
  deletePlayerAccoladeApiUrl,
  deletePlayerContractApiUrl,
  deletePlayerElegibilityApiUrl,
  deleteTimeLineEntryApiUrl,
  fetchCategoryContractTypeApiUrl,
  getPlayerAccoladeListApiUrl,
  getPlayerContractListApiUrl,
  getPlayerDetailsApiUrl,
  getPlayerElegibilityListApiUrl,
  getPlayerManagerListApiUrl,
  getPlayerRankingsApiUrl,
  getPlayerStatsSeasonApiUrl,
  getPlayerStatsSummaryApiUrl,
  getRosterAllocationEndReasonsApiUrl,
  getStatsPresetsApiUrl,
  getTimelineEntryApiUrl,
  getTimelineEntryFieldApiUrl,
  updateFormPlayerTimelineApiUrl,
  updateOrganisationPlayerApiUrl,
  updatePlayerAccoladeApiUrl,
  updatePlayerContractApiUrl,
  updatePlayerElegibilityApiUrl,
} from "@/lib/api-constant";
import { useAuth } from "@/store/useStore";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  transformContractEndReasons,
  transformContractTypeOptions,
  transformFormTemplates,
  transformPlayerAccolades,
  transformPlayerContracts,
  transformPlayerEligibilityRows,
  transformPlayerForms,
  transformPlayerManager,
  transformPlayerProfile,
  transformPlayerRankings,
  transformPlayerStatsSeason,
  transformPlayerStatsSummary,
  transformStatsPresets,
} from "../util/player-profile";

export const useGetPlayerProfile = (orgId: string, playerId: string) => {
  const { accessToken } = useAuth();

  return useQuery({
    queryKey: ["playerProfile", orgId, playerId],
    queryFn: async () => {
      const { data } = await apiClient.get(
        getPlayerDetailsApiUrl(orgId, playerId),
      );
      return transformPlayerProfile(data);
    },
    enabled: !!accessToken && !!orgId && !!playerId,
    retry: 0,
  });
};

export const useGetPlayerStatsSummary = (orgId: string, playerId: string) => {
  const { accessToken } = useAuth();

  return useQuery({
    queryKey: ["playerStatsSummary", orgId, playerId],
    queryFn: async () => {
      const { data } = await apiClient.get(
        getPlayerStatsSummaryApiUrl(orgId, playerId),
      );
      return transformPlayerStatsSummary(data);
    },
    enabled: !!accessToken && !!orgId && !!playerId,
    staleTime: 5 * 60 * 1000,
    retry: 0,
  });
};

export const useGetPlayerStatsSeason = (
  orgId: string,
  playerId: string,
  season: string | null,
) => {
  const { accessToken } = useAuth();

  return useQuery({
    queryKey: ["playerStatsSeason", orgId, playerId, season],
    queryFn: async () => {
      const { data } = await apiClient.get(
        getPlayerStatsSeasonApiUrl(orgId, playerId, season as string),
      );
      return transformPlayerStatsSeason(data);
    },
    enabled: !!accessToken && !!orgId && !!playerId && !!season,
    staleTime: 5 * 60 * 1000,
    retry: 0,
  });
};

export const useGetStatsPresets = (orgId: string) => {
  const { accessToken } = useAuth();

  return useQuery({
    queryKey: ["statsPresets", orgId],
    queryFn: async () => {
      const { data } = await apiClient.get(getStatsPresetsApiUrl(orgId));
      return transformStatsPresets(data);
    },
    enabled: !!accessToken && !!orgId,
    staleTime: 10 * 60 * 1000,
    retry: 0,
  });
};

export const useGetPlayerRankings = (
  orgId: string,
  playerId: string,
  enabled = true,
) => {
  const { accessToken } = useAuth();

  return useQuery({
    queryKey: ["playerRankings", orgId, playerId],
    queryFn: async () => {
      const { data } = await apiClient.get(
        getPlayerRankingsApiUrl(orgId, playerId),
      );
      return transformPlayerRankings(data);
    },
    enabled: !!accessToken && !!orgId && !!playerId && enabled,
    retry: 0,
  });
};

export const useGetPlayerContracts = (
  orgId: string,
  playerId: string,
  enabled = true,
) => {
  const { accessToken } = useAuth();

  return useQuery({
    queryKey: ["playerContracts", orgId, playerId],
    queryFn: async () => {
      const { data } = await apiClient.get(
        getPlayerContractListApiUrl(orgId, playerId),
        { suppressErrorToast: true },
      );
      return transformPlayerContracts(data);
    },
    enabled: !!accessToken && !!orgId && !!playerId && enabled,
    retry: 0,
  });
};

export const useGetPlayerAccolades = (
  orgId: string,
  playerId: string,
  enabled = true,
) => {
  const { accessToken } = useAuth();

  return useQuery({
    queryKey: ["playerAccolades", orgId, playerId],
    queryFn: async () => {
      const { data } = await apiClient.get(
        getPlayerAccoladeListApiUrl(orgId, playerId),
      );
      return transformPlayerAccolades(data);
    },
    enabled: !!accessToken && !!orgId && !!playerId && enabled,
    retry: 0,
  });
};

export const useGetPlayerManager = (
  orgId: string,
  playerId: string,
  enabled = true,
) => {
  const { accessToken } = useAuth();

  return useQuery({
    queryKey: ["playerManager", orgId, playerId],
    queryFn: async () => {
      const { data } = await apiClient.get(
        getPlayerManagerListApiUrl(orgId, playerId),
      );
      return transformPlayerManager(data);
    },
    enabled: !!accessToken && !!orgId && !!playerId && enabled,
    retry: 0,
  });
};

export const useGetPlayerEligibilityRows = (
  orgId: string,
  playerId: string,
  enabled = true,
) => {
  const { accessToken } = useAuth();

  return useQuery({
    queryKey: ["playerEligibilityRows", orgId, playerId],
    queryFn: async () => {
      const { data } = await apiClient.get(
        getPlayerElegibilityListApiUrl(orgId, playerId),
      );
      return transformPlayerEligibilityRows(data);
    },
    enabled: !!accessToken && !!orgId && !!playerId && enabled,
    retry: 0,
  });
};

export const useGetPlayerForms = (
  orgId: string,
  playerId: string,
  enabled = true,
) => {
  const { accessToken } = useAuth();

  return useQuery({
    queryKey: ["playerForms", orgId, playerId],
    queryFn: async () => {
      const { data } = await apiClient.get(
        getTimelineEntryApiUrl(orgId, playerId),
      );
      return transformPlayerForms(data);
    },
    enabled: !!accessToken && !!orgId && !!playerId && enabled,
    retry: 0,
  });
};

export const useGetFormTemplates = (enabled = true) => {
  const { accessToken } = useAuth();

  return useQuery({
    queryKey: ["formTemplates"],
    queryFn: async () => {
      const { data } = await apiClient.get(getTimelineEntryFieldApiUrl());
      return transformFormTemplates(data);
    },
    enabled: !!accessToken && enabled,
    staleTime: 10 * 60 * 1000,
    retry: 0,
  });
};

export const useGetContractTypeOptions = (enabled = true) => {
  const { accessToken } = useAuth();

  return useQuery({
    queryKey: ["contractTypeOptions"],
    queryFn: async () => {
      const { data } = await apiClient.get(fetchCategoryContractTypeApiUrl());
      return transformContractTypeOptions(data);
    },
    enabled: !!accessToken && enabled,
    staleTime: 10 * 60 * 1000,
    retry: 0,
  });
};

export const useGetContractEndReasons = (enabled = true) => {
  const { accessToken } = useAuth();

  return useQuery({
    queryKey: ["contractEndReasons"],
    queryFn: async () => {
      const { data } = await apiClient.get(
        getRosterAllocationEndReasonsApiUrl(),
      );
      return transformContractEndReasons(data);
    },
    enabled: !!accessToken && enabled,
    staleTime: 10 * 60 * 1000,
    retry: 0,
  });
};

export type FormEntryFieldInput = { id: string; value: string | number | null };

export const useCreateFormEntry = (orgId: string, playerId: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      formName,
      fields,
    }: {
      formName: string;
      fields: FormEntryFieldInput[];
    }) => {
      const { data } = await apiClient.post(
        createFormPlayerTimelineApiUrl(orgId, playerId, formName),
        { fields },
      );
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["playerForms", orgId, playerId] });
    },
  });
};

export const useUpdateFormEntry = (orgId: string, playerId: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      formId,
      fields,
    }: {
      formId: string;
      fields: FormEntryFieldInput[];
    }) => {
      const { data } = await apiClient.put(
        updateFormPlayerTimelineApiUrl(orgId, formId),
        { fields },
      );
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["playerForms", orgId, playerId] });
    },
  });
};

export const useDeleteFormEntry = (orgId: string, playerId: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (formId: string) => {
      const { data } = await apiClient.delete(
        deleteTimeLineEntryApiUrl(orgId, formId),
      );
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["playerForms", orgId, playerId] });
    },
  });
};

export type AccoladeInput = {
  season: string;
  accoladeCategory: string;
  accoladeName: string;
};

const toAccoladeBody = (input: AccoladeInput) => ({
  season: input.season,
  accolade_category: input.accoladeCategory,
  accolade_name: input.accoladeName,
});

export const useCreateAccolade = (orgId: string, playerId: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (input: AccoladeInput) => {
      const { data } = await apiClient.post(
        createPlayerAccoladeApiUrl(orgId, playerId),
        toAccoladeBody(input),
      );
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["playerAccolades", orgId, playerId] });
    },
  });
};

export const useUpdateAccolade = (orgId: string, playerId: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, ...input }: AccoladeInput & { id: string }) => {
      const { data } = await apiClient.put(
        updatePlayerAccoladeApiUrl(orgId, id),
        toAccoladeBody(input),
      );
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["playerAccolades", orgId, playerId] });
    },
  });
};

export const useDeleteAccolade = (orgId: string, playerId: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: string) => {
      const { data } = await apiClient.delete(
        deletePlayerAccoladeApiUrl(orgId, id),
      );
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["playerAccolades", orgId, playerId] });
    },
  });
};

export type EligibilityInput = {
  eligibilityType: string;
  season: string;
  teamId: string | null;
  eligibilityStatus: string;
};

const toEligibilityBody = (input: EligibilityInput) => ({
  eligibility_type: input.eligibilityType,
  season: input.season,
  team_id: input.teamId,
  eligibility_status: input.eligibilityStatus,
});

export const useCreateEligibility = (orgId: string, playerId: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (input: EligibilityInput) => {
      const { data } = await apiClient.post(
        createPlayerElegibilityApiUrl(orgId, playerId),
        toEligibilityBody(input),
      );
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["playerEligibilityRows", orgId, playerId],
      });
      queryClient.invalidateQueries({ queryKey: ["playerProfile", orgId, playerId] });
    },
  });
};

export const useUpdateEligibility = (orgId: string, playerId: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, ...input }: EligibilityInput & { id: string }) => {
      const { data } = await apiClient.put(
        updatePlayerElegibilityApiUrl(orgId, id),
        toEligibilityBody(input),
      );
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["playerEligibilityRows", orgId, playerId],
      });
      queryClient.invalidateQueries({ queryKey: ["playerProfile", orgId, playerId] });
    },
  });
};

export const useDeleteEligibility = (orgId: string, playerId: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: string) => {
      const { data } = await apiClient.delete(
        deletePlayerElegibilityApiUrl(orgId, id),
      );
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["playerEligibilityRows", orgId, playerId],
      });
      queryClient.invalidateQueries({ queryKey: ["playerProfile", orgId, playerId] });
    },
  });
};

export type ContractInput = {
  team: string;
  startSeason: string;
  endSeason: string;
  contractType: string;
  signingDate: string;
  startDate?: string;
  endDate?: string;
  signingAnnouncementSource?: string;
  contractEndReason?: string;
};

const toContractBody = (input: ContractInput) => ({
  team: input.team,
  start_season: input.startSeason,
  end_season: input.endSeason,
  contract_type: input.contractType,
  signing_date: input.signingDate,
  start_date: input.startDate || undefined,
  end_date: input.endDate || undefined,
  signing_announcement_source: input.signingAnnouncementSource || undefined,
  contract_end_reason: input.contractEndReason || undefined,
});

export const useCreateContract = (orgId: string, playerId: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (input: ContractInput) => {
      const { data } = await apiClient.post(
        createPlayerContractApiUrl(orgId, playerId),
        toContractBody(input),
      );
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["playerContracts", orgId, playerId] });
      queryClient.invalidateQueries({ queryKey: ["playerProfile", orgId, playerId] });
    },
  });
};

export const useUpdateContract = (orgId: string, playerId: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, ...input }: ContractInput & { id: string }) => {
      const { data } = await apiClient.put(
        updatePlayerContractApiUrl(orgId, id),
        toContractBody(input),
      );
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["playerContracts", orgId, playerId] });
      queryClient.invalidateQueries({ queryKey: ["playerProfile", orgId, playerId] });
    },
  });
};

export const useDeleteContract = (orgId: string, playerId: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: string) => {
      const { data } = await apiClient.delete(
        deletePlayerContractApiUrl(orgId, id),
      );
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["playerContracts", orgId, playerId] });
      queryClient.invalidateQueries({ queryKey: ["playerProfile", orgId, playerId] });
    },
  });
};

export type EditPlayerInput = {
  firstName: string;
  preferredFirstName: string;
  lastName: string;
  preferredLastName: string;
  dateOfBirth: string;
  height: string;
  position: string;
  secondaryPosition: string;
  state: string;
  preferredFoot: string;
  juniorTeam: string;
  externalId: string;
};

export const useUpdatePlayerProfile = (orgId: string, playerId: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (input: EditPlayerInput) => {
      const { data } = await apiClient.put(
        updateOrganisationPlayerApiUrl(orgId, playerId),
        {
          first_name: input.firstName,
          preferred_first_name: input.preferredFirstName,
          last_name: input.lastName,
          preferred_last_name: input.preferredLastName,
          date_of_birth: input.dateOfBirth,
          height: input.height,
          position: input.position,
          secondary_position: input.secondaryPosition,
          state: input.state,
          preferred_foot: input.preferredFoot,
          junior_team: input.juniorTeam,
          external_id: input.externalId,
        },
      );
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["playerProfile", orgId, playerId] });
    },
  });
};
