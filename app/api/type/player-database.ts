export type PlayerDatabaseSortKey =
  | "name"
  | "club"
  | "position"
  | "contract_end"
  | "age"
  | "height";

export type PlayerDatabaseEligibilityTag = {
  type: string;
  season: number;
  label: string;
  shortLabel: string;
};

export type PlayerDatabaseRow = {
  id: number;
  displayName: string;
  firstName: string;
  lastName: string;
  position: string | null;
  positionLabel: string;
  positionShortLabel: string;
  secondaryPosition: string | null;
  secondaryPositionLabel: string | null;
  secondaryPositionShortLabel: string | null;
  juniorTeam: string | null;
  height: number | null;
  dateOfBirth: string | null;
  age: number | null;
  currentClub: { id: number; shortName: string } | null;
  contractEndSeason: number | null;
  contractTypeDescription: string | null;
  agentName: string | null;
  agentCompany: string | null;
  eligibilityTags: PlayerDatabaseEligibilityTag[];
};

export type PlayerDatabaseListResponse = {
  count: number;
  page: number;
  pageSize: number;
  results: PlayerDatabaseRow[];
};

export type PlayerDatabaseOption = { value: string; label: string };

export type PlayerDatabasePositionOption = {
  value: string;
  label: string;
  shortLabel: string;
};

export type PlayerDatabaseClubOption = {
  id: number;
  value: string;
  label: string;
  shortLabel: string;
};

export type PlayerDatabaseEligibilityTypeOption = {
  value: string;
  label: string;
  requiresClub: boolean;
};

export type PlayerDatabaseNamedOption = {
  id: number;
  value: string;
  label: string;
};

export type PlayerDatabaseAwardCategoryOption = {
  value: string;
  label: string;
  names: PlayerDatabaseOption[];
};

export type PlayerDatabaseOptions = {
  clubs: PlayerDatabaseClubOption[];
  positions: PlayerDatabasePositionOption[];
  contractEndSeasons: number[];
  eligibilityTypes: PlayerDatabaseEligibilityTypeOption[];
  eligibilitySeasons: number[];
  agents: PlayerDatabaseNamedOption[];
  companies: PlayerDatabaseNamedOption[];
  preferredFeet: PlayerDatabaseOption[];
  states: PlayerDatabaseOption[];
  eligibilityStatuses: PlayerDatabaseOption[];
  contractTypes: PlayerDatabaseOption[];
  contractEndReasons: PlayerDatabaseOption[];
  awardCategories: PlayerDatabaseAwardCategoryOption[];
};

export type PlayerDatabaseFilters = {
  clubId: string;
  position: string;
  contractEndSeason: string;
  eligibilityType: string;
  eligibilitySeason: string;
  ageMin: string;
  ageMax: string;
  agentId: string;
  agentCompanyId: string;
  juniorTeam: string;
};

export type PlayerDatabaseDetails = {
  id: number;
  displayName: string;
  firstName: string;
  lastName: string;
  preferredFirstName: string | null;
  preferredLastName: string | null;
  dateOfBirth: string | null;
  height: number | null;
  state: string | null;
  stateLabel: string | null;
  position: string;
  positionLabel: string;
  positionShortLabel: string;
  secondaryPosition: string | null;
  secondaryPositionLabel: string | null;
  secondaryPositionShortLabel: string | null;
  preferredFoot: string | null;
  preferredFootLabel: string | null;
  juniorTeam: string | null;
  externalId: string | null;
};

export type PlayerDatabaseListParams = {
  page: number;
  pageSize: number;
  q: string;
  sort: string;
  filters: PlayerDatabaseFilters;
};
