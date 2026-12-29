export type DirectoryCounts = {
  agencies: number;
  agents: number;
  players: number;
};

export type DirectoryPlayerRow = {
  allocationId: number;
  playerId: number;
  playerName: string;
  positionLabel: string | null;
  teamShortName: string | null;
  startDate: string | null;
  contractEndSeason: number | null;
};

export type DirectoryAgentRow = {
  id: number;
  name: string;
  firstName: string;
  lastName: string;
  position: string | null;
  phone: string | null;
  phoneLink: string | null;
  email: string | null;
  startDate: string | null;
  endDate: string | null;
  isCurrent: boolean;
  playerCount: number;
  players: DirectoryPlayerRow[];
};

export type DirectoryAgencyRow = {
  id: number;
  name: string;
  phone: string | null;
  phoneLink: string | null;
  email: string | null;
  website: string | null;
  websiteLink: string | null;
  agentCount: number;
  playerCount: number;
  agents: DirectoryAgentRow[];
};

export type DirectoryOption = {
  value: string;
  label: string;
};

export type DirectoryOptions = {
  clubs: DirectoryOption[];
  positions: DirectoryOption[];
  states: DirectoryOption[];
  contractEndSeasons: DirectoryOption[];
  eligibilityTypes: DirectoryOption[];
  eligibilitySeasons: DirectoryOption[];
};

export type NoAgentPlayerRow = {
  playerId: number;
  playerName: string;
  positionLabel: string | null;
  teamShortName: string | null;
  contractEndSeason: number | null;
};

export type NoAgentSubGroup = {
  count: number;
  players: NoAgentPlayerRow[];
};

export type NoAgentGroup = {
  listed: NoAgentSubGroup;
  notListed: NoAgentSubGroup;
};

export type DirectoryResponse = {
  counts: DirectoryCounts;
  agencies: DirectoryAgencyRow[];
  noAgent: NoAgentGroup;
  options: DirectoryOptions;
};

export type DirectoryFilterParams = {
  q?: string;
  clubId?: string;
  position?: string;
  state?: string;
  contractEndSeason?: string;
  eligibilityType?: string;
  eligibilitySeason?: string;
  ageMin?: string;
  ageMax?: string;
  juniorTeam?: string;
};

export type PreviousAgentAction = "ask" | "end_previous" | "keep_previous";

export type CreateAllocationPayload = {
  playerId: number;
  agentId: number;
  startDate: string;
  previousAgentAction: PreviousAgentAction;
};

export type PreviousAgentOption = {
  action: PreviousAgentAction;
  label: string;
  description: string;
};

export type PreviousAgentOpenResponse = {
  heading: string;
  previousAgents: unknown[];
  options: PreviousAgentOption[];
};

export type UpdateAllocationPayload = {
  playerId: number;
  agentId: number;
  startDate: string;
  endDate: string | null;
};

export type ReassignPlayersPayload = {
  toAgentId: number;
  startDate: string;
  allocationIds?: number[];
};

export type ReassignPlayersResponse = {
  movedPlayers: number;
};

export type MoveAgentAgencyPayload = {
  toCompanyId: number;
  startDate: string;
  allocationIds?: number[];
};

export type MoveAgentAgencyResponse = {
  agentId: number;
  movedPlayers: number;
};

export type ReassignAgentsPayload = {
  toCompanyId: number;
  startDate: string;
};

export type ReassignAgentsResponse = {
  movedAgents: number;
};

export type AgencyPayload = {
  name: string;
  phone?: string;
  email?: string;
  website?: string;
};

export type AgentPayload = {
  companyId: number;
  firstName: string;
  lastName: string;
  position?: string;
  phone?: string;
  email?: string;
  startDate?: string;
  endDate?: string | null;
};

export type AgencyHasLinksError = {
  code: "AGENCY_HAS_LINKS";
  message: string;
  agentsCount: number;
  playersCount: number;
};

export type AgentHasLinksError = {
  code: "AGENT_HAS_LINKS";
  message: string;
  playersCount: number;
};
