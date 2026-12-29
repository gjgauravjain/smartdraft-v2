import {
  DirectoryAgencyRow,
  DirectoryFilterParams,
  DirectoryOptions,
  DirectoryPlayerRow,
  DirectoryResponse,
} from "@/app/api/type/player-manager";
import {
  AgentViewRow,
  ClubViewGroup,
  ClubViewPlayerRow,
  PlayerManagerSortState,
} from "./type";

export const PLAYER_MANAGER_PAGE_SIZE = 25;

export const sortPlayerRows = <T extends ClubViewPlayerRow | DirectoryPlayerRow>(
  rows: T[],
  sort: PlayerManagerSortState,
): T[] => {
  const getValue = (row: T): string | number | null => {
    switch (sort.column) {
      case "player":
        return "playerName" in row ? row.playerName : null;
      case "club":
        return "teamShortName" in row ? row.teamShortName : null;
      case "since":
        return "startDate" in row ? row.startDate : null;
      case "contractEnd":
        return "contractEndSeason" in row ? row.contractEndSeason : null;
      default:
        return null;
    }
  };

  return [...rows].sort((a, b) => {
    const aVal = getValue(a);
    const bVal = getValue(b);

    if (aVal === null && bVal === null) return 0;
    if (aVal === null) return 1;
    if (bVal === null) return -1;

    const direction = sort.direction === "asc" ? 1 : -1;

    if (typeof aVal === "number" && typeof bVal === "number") {
      return (aVal - bVal) * direction;
    }

    return String(aVal).localeCompare(String(bVal)) * direction;
  });
};

const toClubViewPlayerRow = (
  player: DirectoryPlayerRow,
  agentId: number,
  agentName: string | null,
  agencyName: string | null,
): ClubViewPlayerRow => ({
  allocationId: player.allocationId,
  playerId: player.playerId,
  playerName: player.playerName,
  teamShortName: player.teamShortName,
  agentId,
  agentName,
  agencyName,
  startDate: player.startDate,
  contractEndSeason: player.contractEndSeason,
  isNoAgent: false,
});

export const buildAgentView = (directory: DirectoryResponse): AgentViewRow[] => {
  const rows: AgentViewRow[] = [];

  directory.agencies.forEach((agency) => {
    agency.agents.forEach((agent) => {
      rows.push({
        agentId: agent.id,
        agentName: agent.name,
        agencyName: agency.name,
        agencyId: agency.id,
        phone: agent.phone,
        phoneLink: agent.phoneLink,
        email: agent.email,
        endDate: agent.endDate,
        isCurrent: agent.isCurrent,
        playerCount: agent.playerCount,
        players: agent.players.map((player) =>
          toClubViewPlayerRow(player, agent.id, agent.name, agency.name),
        ),
      });
    });
  });

  return rows;
};

export const buildClubView = (directory: DirectoryResponse): ClubViewGroup[] => {
  const byClub = new Map<string, ClubViewPlayerRow[]>();

  const pushTo = (key: string, row: ClubViewPlayerRow) => {
    const existing = byClub.get(key);
    if (existing) {
      existing.push(row);
    } else {
      byClub.set(key, [row]);
    }
  };

  directory.agencies.forEach((agency: DirectoryAgencyRow) => {
    agency.agents.forEach((agent) => {
      agent.players.forEach((player) => {
        const key = player.teamShortName ?? "__no_club__";
        pushTo(
          key,
          toClubViewPlayerRow(player, agent.id, agent.name, agency.name),
        );
      });
    });
  });

  directory.noAgent.listed.players.forEach((player) => {
    const key = player.teamShortName ?? "__no_club__";
    pushTo(key, {
      allocationId: 0,
      playerId: player.playerId,
      playerName: player.playerName,
      teamShortName: player.teamShortName,
      agentId: null,
      agentName: null,
      agencyName: null,
      startDate: null,
      contractEndSeason: player.contractEndSeason,
      isNoAgent: true,
    });
  });

  const groups: ClubViewGroup[] = Array.from(byClub.entries())
    .filter(([key]) => key !== "__no_club__")
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([teamShortName, players]) => ({ teamShortName, players }));

  const noClub = byClub.get("__no_club__");
  if (noClub) {
    groups.push({ teamShortName: null, players: noClub });
  }

  return groups;
};

export const formatPhoneLink = (phoneLink: string | null) =>
  phoneLink ? `tel:${phoneLink}` : null;

export const formatEmailLink = (email: string | null) =>
  email ? `mailto:${email}` : null;

const FILTER_FIELDS: {
  key: keyof DirectoryFilterParams;
  label: string;
}[] = [
  { key: "clubId", label: "Club" },
  { key: "position", label: "Position" },
  { key: "state", label: "State" },
  { key: "contractEndSeason", label: "Contract end" },
  { key: "eligibilityType", label: "Eligibility type" },
  { key: "eligibilitySeason", label: "Eligibility year" },
  { key: "ageMin", label: "Age from" },
  { key: "ageMax", label: "Age to" },
  { key: "juniorTeam", label: "Junior club" },
];

export const countActiveFilters = (filters: DirectoryFilterParams) =>
  FILTER_FIELDS.filter(({ key }) => !!filters[key]).length;

export type FilterChip = {
  key: keyof DirectoryFilterParams;
  label: string;
  value: string;
};

const findOptionLabel = (
  options: { value: string; label: string }[],
  value: string,
) => options.find((option) => option.value === value)?.label ?? value;

export const getFilterChips = (
  filters: DirectoryFilterParams,
  options: DirectoryOptions,
): FilterChip[] =>
  FILTER_FIELDS.filter(({ key }) => !!filters[key]).map(({ key, label }) => {
    const value = filters[key] as string;

    if (key === "clubId") {
      return {
        key,
        label,
        value: value === "none" ? "No current club" : findOptionLabel(options.clubs, value),
      };
    }
    if (key === "position") {
      return { key, label, value: findOptionLabel(options.positions, value) };
    }
    if (key === "eligibilityType") {
      return {
        key,
        label,
        value: findOptionLabel(options.eligibilityTypes, value),
      };
    }

    return { key, label, value };
  });

export const getMatchHint = (
  matchedCount: number,
  fullCount: number,
  hasSearch: boolean,
  filterCount: number,
): string | null => {
  if (matchedCount >= fullCount) return null;

  const filterWord = filterCount === 1 ? "filter" : "filters";
  const reason =
    hasSearch && filterCount > 0
      ? `search and ${filterWord}`
      : filterCount > 0
        ? filterWord
        : "search";

  return `${matchedCount} of ${fullCount} player${fullCount === 1 ? "" : "s"} match the ${reason}`;
};

export const getEmptyStateMessage = (
  hasSearch: boolean,
  filterCount: number,
): { message: string; clearLabel: string } => {
  if (filterCount > 0 && hasSearch) {
    return {
      message: "No agencies, agents or players match.",
      clearLabel: "Clear search and filters",
    };
  }
  if (filterCount > 0) {
    return {
      message: "No agencies, agents or players match.",
      clearLabel: "Clear filters",
    };
  }
  return {
    message: "No agencies, agents or players match.",
    clearLabel: "Clear search",
  };
};
