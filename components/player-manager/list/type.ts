export type PlayerManagerViewMode = "agency" | "agent" | "club";

export type PlayerManagerSortColumn =
  | "player"
  | "club"
  | "since"
  | "contractEnd";

export type PlayerManagerSortState = {
  column: PlayerManagerSortColumn;
  direction: "asc" | "desc";
};

export type ClubViewPlayerRow = {
  allocationId: number;
  playerId: number;
  playerName: string;
  teamShortName: string | null;
  agentId: number | null;
  agentName: string | null;
  agencyName: string | null;
  startDate: string | null;
  contractEndSeason: number | null;
  isNoAgent: boolean;
};

export type ClubViewGroup = {
  teamShortName: string | null;
  players: ClubViewPlayerRow[];
};

export type AgentViewRow = {
  agentId: number;
  agentName: string;
  agencyName: string;
  agencyId: number;
  phone: string | null;
  phoneLink: string | null;
  email: string | null;
  endDate: string | null;
  isCurrent: boolean;
  playerCount: number;
  players: ClubViewPlayerRow[];
};
