import {
  AgencyHasLinksError,
  AgentHasLinksError,
  AgencyPayload,
  AgentPayload,
  CreateAllocationPayload,
  DirectoryAgencyRow,
  DirectoryAgentRow,
  DirectoryFilterParams,
  DirectoryOption,
  DirectoryOptions,
  DirectoryPlayerRow,
  DirectoryResponse,
  MoveAgentAgencyPayload,
  NoAgentGroup,
  NoAgentPlayerRow,
  PreviousAgentOpenResponse,
  ReassignAgentsPayload,
  ReassignPlayersPayload,
  UpdateAllocationPayload,
} from "@/app/api/type/player-manager";

// Most option lists are {value, label} pairs (positions, states,
// eligibility types), but a plain list of years (contract end, eligibility
// season) comes back as bare numbers, not objects — handle both.
const toOptions = (options: unknown): DirectoryOption[] =>
  Array.isArray(options)
    ? (options as unknown[]).map((option) => {
        if (option !== null && typeof option === "object") {
          const record = option as Record<string, unknown>;
          return { value: String(record.value), label: String(record.label) };
        }
        return { value: String(option), label: String(option) };
      })
    : [];

// Clubs come back as {id, short_name}, like every other club reference in
// this API, not the generic {value, label} shape the other option lists use.
const toClubOptions = (options: unknown): DirectoryOption[] =>
  Array.isArray(options)
    ? (options as Record<string, unknown>[]).map((option) => ({
        value: String(option.id),
        label: String(option.short_name),
      }))
    : [];

const transformPlayerRow = (row: Record<string, unknown>): DirectoryPlayerRow => ({
  allocationId: row.allocation_id as number,
  playerId: row.player_id as number,
  playerName: row.player_name as string,
  positionLabel: (row.position_label as string | null) ?? null,
  teamShortName: (row.team_short_name as string | null) ?? null,
  startDate: (row.start_date as string | null) ?? null,
  contractEndSeason: (row.contract_end_season as number | null) ?? null,
});

const transformNoAgentPlayerRow = (
  row: Record<string, unknown>,
): NoAgentPlayerRow => ({
  playerId: row.player_id as number,
  playerName: row.player_name as string,
  positionLabel: (row.position_label as string | null) ?? null,
  teamShortName: (row.team_short_name as string | null) ?? null,
  contractEndSeason: (row.contract_end_season as number | null) ?? null,
});

const transformAgentRow = (row: Record<string, unknown>): DirectoryAgentRow => ({
  id: row.id as number,
  name: row.name as string,
  firstName: row.first_name as string,
  lastName: row.last_name as string,
  position: (row.position as string | null) ?? null,
  phone: (row.phone as string | null) ?? null,
  phoneLink: (row.phone_link as string | null) ?? null,
  email: (row.email as string | null) ?? null,
  startDate: (row.start_date as string | null) ?? null,
  endDate: (row.end_date as string | null) ?? null,
  isCurrent: Boolean(row.is_current),
  playerCount: row.player_count as number,
  players: ((row.players as Record<string, unknown>[]) ?? []).map(
    transformPlayerRow,
  ),
});

const transformAgencyRow = (row: Record<string, unknown>): DirectoryAgencyRow => ({
  id: row.id as number,
  name: row.name as string,
  phone: (row.phone as string | null) ?? null,
  phoneLink: (row.phone_link as string | null) ?? null,
  email: (row.email as string | null) ?? null,
  website: (row.website as string | null) ?? null,
  websiteLink: (row.website_link as string | null) ?? null,
  agentCount: row.agent_count as number,
  playerCount: row.player_count as number,
  agents: ((row.agents as Record<string, unknown>[]) ?? []).map(
    transformAgentRow,
  ),
});

const transformOptions = (options: Record<string, unknown>): DirectoryOptions => ({
  clubs: toClubOptions(options?.clubs),
  positions: toOptions(options?.positions),
  states: toOptions(options?.states),
  contractEndSeasons: toOptions(options?.contract_end_seasons),
  eligibilityTypes: toOptions(options?.eligibility_types),
  eligibilitySeasons: toOptions(options?.eligibility_seasons),
});

const transformNoAgent = (noAgent: Record<string, unknown>): NoAgentGroup => {
  const listed = (noAgent?.listed ?? {}) as Record<string, unknown>;
  const notListed = (noAgent?.not_listed ?? {}) as Record<string, unknown>;
  return {
    listed: {
      count: (listed.count as number) ?? 0,
      players: ((listed.players as Record<string, unknown>[]) ?? []).map(
        transformNoAgentPlayerRow,
      ),
    },
    notListed: {
      count: (notListed.count as number) ?? 0,
      players: ((notListed.players as Record<string, unknown>[]) ?? []).map(
        transformNoAgentPlayerRow,
      ),
    },
  };
};

export const transformDirectoryResponse = (
  data: Record<string, unknown>,
): DirectoryResponse => ({
  counts: {
    agencies: (data.counts as Record<string, number>)?.agencies ?? 0,
    agents: (data.counts as Record<string, number>)?.agents ?? 0,
    players: (data.counts as Record<string, number>)?.players ?? 0,
  },
  agencies: ((data.agencies as Record<string, unknown>[]) ?? []).map(
    transformAgencyRow,
  ),
  noAgent: transformNoAgent(data.no_agent as Record<string, unknown>),
  options: transformOptions(data.options as Record<string, unknown>),
});

export const transformDirectoryFilterParams = (
  filters: DirectoryFilterParams,
): Record<string, string | undefined> => ({
  q: filters.q,
  club_id: filters.clubId,
  position: filters.position,
  state: filters.state,
  contract_end_season: filters.contractEndSeason,
  eligibility_type: filters.eligibilityType,
  eligibility_season: filters.eligibilitySeason,
  age_min: filters.ageMin,
  age_max: filters.ageMax,
  junior_team: filters.juniorTeam,
});

export const transformCreateAllocationPayload = (
  payload: CreateAllocationPayload,
) => ({
  player_id: payload.playerId,
  agent_id: payload.agentId,
  start_date: payload.startDate,
  previous_agent_action: payload.previousAgentAction,
});

export const transformPreviousAgentOpenResponse = (
  data: Record<string, unknown>,
): PreviousAgentOpenResponse => ({
  heading: data.heading as string,
  previousAgents: (data.previous_agents as unknown[]) ?? [],
  options: ((data.options as Record<string, unknown>[]) ?? []).map(
    (option) => ({
      action: option.action as PreviousAgentOpenResponse["options"][number]["action"],
      label: option.label as string,
      description: option.description as string,
    }),
  ),
});

export const transformUpdateAllocationPayload = (
  payload: UpdateAllocationPayload,
) => ({
  player_id: payload.playerId,
  agent_id: payload.agentId,
  start_date: payload.startDate,
  end_date: payload.endDate,
});

export const transformReassignPlayersPayload = (
  payload: ReassignPlayersPayload,
) => ({
  to_agent_id: payload.toAgentId,
  start_date: payload.startDate,
  ...(payload.allocationIds ? { allocation_ids: payload.allocationIds } : {}),
});

export const transformMoveAgentAgencyPayload = (
  payload: MoveAgentAgencyPayload,
) => ({
  to_company_id: payload.toCompanyId,
  start_date: payload.startDate,
  ...(payload.allocationIds ? { allocation_ids: payload.allocationIds } : {}),
});

export const transformReassignAgentsPayload = (
  payload: ReassignAgentsPayload,
) => ({
  to_company_id: payload.toCompanyId,
  start_date: payload.startDate,
});

export const transformAgencyPayload = (payload: AgencyPayload) => ({
  name: payload.name,
  phone: payload.phone,
  email: payload.email,
  website: payload.website,
});

export const transformAgentPayload = (payload: AgentPayload) => ({
  company_id: payload.companyId,
  first_name: payload.firstName,
  last_name: payload.lastName,
  position: payload.position,
  phone: payload.phone,
  email: payload.email,
  start_date: payload.startDate,
  end_date: payload.endDate,
});

export const isAgencyHasLinksError = (
  data: unknown,
): data is AgencyHasLinksError =>
  !!data &&
  typeof data === "object" &&
  (data as Record<string, unknown>).code === "AGENCY_HAS_LINKS";

export const isAgentHasLinksError = (
  data: unknown,
): data is AgentHasLinksError =>
  !!data &&
  typeof data === "object" &&
  (data as Record<string, unknown>).code === "AGENT_HAS_LINKS";

export const transformAgencyHasLinksError = (
  data: Record<string, unknown>,
): AgencyHasLinksError => ({
  code: "AGENCY_HAS_LINKS",
  message: data.message as string,
  agentsCount: data.agents_count as number,
  playersCount: data.players_count as number,
});

export const transformAgentHasLinksError = (
  data: Record<string, unknown>,
): AgentHasLinksError => ({
  code: "AGENT_HAS_LINKS",
  message: data.message as string,
  playersCount: data.players_count as number,
});
