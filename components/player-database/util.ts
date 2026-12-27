import {
  PlayerDatabaseFilters,
  PlayerDatabaseOptions,
} from "@/app/api/type/player-database";
import { PlayerDatabaseColumnDef, PlayerDatabaseColumnKey } from "./type";

export const PLAYER_DATABASE_COLUMNS: PlayerDatabaseColumnDef[] = [
  {
    key: "club",
    label: "Club",
    width: "110px",
    defaultVisible: true,
    sortKey: "club",
  },
  {
    key: "contract",
    label: "Contract",
    width: "90px",
    defaultVisible: true,
    sortKey: "contract_end",
    numeric: true,
  },
  {
    key: "position",
    label: "Position",
    width: "140px",
    defaultVisible: true,
    sortKey: "position",
  },
  {
    key: "secondaryPosition",
    label: "Secondary",
    width: "140px",
    defaultVisible: true,
  },
  {
    key: "eligibility",
    label: "Eligibility",
    width: "160px",
    defaultVisible: true,
  },
  {
    key: "age",
    label: "Age",
    width: "70px",
    defaultVisible: true,
    sortKey: "age",
    numeric: true,
  },
  {
    key: "height",
    label: "Height",
    width: "90px",
    defaultVisible: true,
    sortKey: "height",
    numeric: true,
  },
  { key: "agent", label: "Agent", width: "150px", defaultVisible: true },
  { key: "company", label: "Company", width: "150px", defaultVisible: false },
  {
    key: "juniorTeam",
    label: "Junior club",
    width: "180px",
    defaultVisible: false,
  },
  {
    key: "dateOfBirth",
    label: "Date of birth",
    width: "130px",
    defaultVisible: false,
  },
];

export const DEFAULT_COLUMN_KEYS: PlayerDatabaseColumnKey[] =
  PLAYER_DATABASE_COLUMNS.filter((c) => c.defaultVisible).map((c) => c.key);

const COLUMNS_STORAGE_KEY = "player-database-columns";

export const loadStoredColumns = (): PlayerDatabaseColumnKey[] | null => {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(COLUMNS_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return null;
    return parsed;
  } catch {
    return null;
  }
};

export const saveStoredColumns = (keys: PlayerDatabaseColumnKey[]) => {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(COLUMNS_STORAGE_KEY, JSON.stringify(keys));
  } catch {
    // ignore storage failures
  }
};

export const EMPTY_FILTERS: PlayerDatabaseFilters = {
  clubId: "",
  position: "",
  contractEndSeason: "",
  eligibilityType: "",
  eligibilitySeason: "",
  ageMin: "",
  ageMax: "",
  agentId: "",
  agentCompanyId: "",
  juniorTeam: "",
};

export const countActiveFilters = (filters: PlayerDatabaseFilters): number =>
  Object.values(filters).filter(Boolean).length;

type FilterChip = { key: keyof PlayerDatabaseFilters; label: string; value: string };

export const getActiveFilterChips = (
  filters: PlayerDatabaseFilters,
  options: PlayerDatabaseOptions,
): FilterChip[] => {
  const chips: FilterChip[] = [];

  if (filters.clubId) {
    const label =
      filters.clubId === "none"
        ? "No current club"
        : options.clubs.find((c) => c.value === filters.clubId)?.label ??
          filters.clubId;
    chips.push({ key: "clubId", label: "Club", value: label });
  }
  if (filters.position) {
    const label =
      options.positions.find((p) => p.value === filters.position)?.label ??
      filters.position;
    chips.push({ key: "position", label: "Position", value: label });
  }
  if (filters.contractEndSeason) {
    chips.push({
      key: "contractEndSeason",
      label: "Contract end",
      value: filters.contractEndSeason,
    });
  }
  if (filters.eligibilityType) {
    const label =
      options.eligibilityTypes.find((t) => t.value === filters.eligibilityType)
        ?.label ?? filters.eligibilityType;
    chips.push({ key: "eligibilityType", label: "Eligibility type", value: label });
  }
  if (filters.eligibilitySeason) {
    chips.push({
      key: "eligibilitySeason",
      label: "Eligibility year",
      value: filters.eligibilitySeason,
    });
  }
  if (filters.ageMin) {
    chips.push({ key: "ageMin", label: "Age from", value: filters.ageMin });
  }
  if (filters.ageMax) {
    chips.push({ key: "ageMax", label: "Age to", value: filters.ageMax });
  }
  if (filters.agentId) {
    const label =
      options.agents.find((a) => a.value === filters.agentId)?.label ??
      filters.agentId;
    chips.push({ key: "agentId", label: "Agent", value: label });
  }
  if (filters.agentCompanyId) {
    const label =
      options.companies.find((c) => c.value === filters.agentCompanyId)
        ?.label ?? filters.agentCompanyId;
    chips.push({ key: "agentCompanyId", label: "Company", value: label });
  }
  if (filters.juniorTeam) {
    chips.push({ key: "juniorTeam", label: "Junior club", value: filters.juniorTeam });
  }

  return chips;
};

export const formatDateOfBirth = (value: string | null): string => {
  if (!value) return "-";
  const date = new Date(`${value}T00:00`);
  return date.toLocaleDateString("en-AU", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};
