export type PlayerProfileHeroClub = {
  teamId: string;
  shortName: string;
  colour: string | null;
  isCurrent: boolean;
} | null;

export type PlayerProfileEligibilityChip = {
  shortLabel: string;
  label: string;
};

export type PlayerProfileAwardSummary = {
  name: string;
  count: number;
  seasonsLabel: string;
};

export type PlayerProfileType = {
  id: string;
  photoUrl: string | null;
  firstName: string;
  preferredFirstName: string;
  lastName: string;
  preferredLastName: string;
  heroClub: PlayerProfileHeroClub;
  contractStatusLabel: string;
  age: number | null;
  dateOfBirth: string | null;
  height: string | null;
  preferredFoot: string | null;
  state: string | null;
  juniorTeam: string | null;
  position: string | null;
  secondaryPosition: string | null;
  externalId: string | null;
  eligibility: PlayerProfileEligibilityChip[];
  awardsSummary: PlayerProfileAwardSummary[];
  currentManagementAllocation: PlayerManagerType | null;
};

export type StatPresetField = {
  fieldName: string;
  shortName: string;
  displayName: string;
  format: string;
  unit: string;
};

export type StatPreset = {
  positionCode: string;
  displayName: string;
  stats: StatPresetField[];
};

export type PlayerCareerStats = {
  games: number;
  goals: number;
  averageGoals: number;
  averageDisposals: number;
};

export type PlayerRecentGame = {
  roundName: string;
  opponent: string;
  stats: Record<string, number | string | null>;
};

export type PlayerSeasonStatRow = {
  season: string;
  teamName: string;
  teamShortName: string;
  gamesPlayed: number;
  averages: Record<string, number | string | null>;
  competitionCode?: string;
};

export type PlayerAvailabilityRound = {
  round: string;
  roundName: string;
  opponent: string;
  status: "played" | "missed" | "no_game";
  isFinal: boolean;
};

export type PlayerAvailabilitySeason = {
  season: string;
  teamName: string;
  teamShortName: string;
  gamesPlayed: number;
  teamGamesPlayed: number;
  pct: number;
  competitionCode?: string;
  rounds: PlayerAvailabilityRound[];
};

export type PlayerStatsSummaryType = {
  career: PlayerCareerStats;
  defaultPreset: StatPreset;
  recentGames: PlayerRecentGame[];
  seasons: PlayerSeasonStatRow[];
  availability: PlayerAvailabilitySeason[];
};

export type PlayerSeasonRoundDetail = {
  roundName: string;
  date: string;
  opponent: string;
  venue: string;
  stats: Record<string, number | string | null>;
};

export type PlayerStatsSeasonType = {
  season: string;
  rounds: PlayerSeasonRoundDetail[];
};

export type StatsPresetsType = {
  presets: StatPreset[];
  defaultPositionCode: string;
};

export type PlayerRankingRow = {
  rankingListId: string;
  name: string;
  ranking: number;
  tier: string | null;
  total: number;
};

export type PlayerContractType = {
  id: string;
  teamShortName: string;
  startSeason: string;
  endSeason: string;
  contractType: string;
  contractTypeDescription: string;
  signingDate: string | null;
  contractEndReason: string | null;
  contractEndReasonDescription: string | null;
  isCurrent: boolean;
};

export type PlayerAccoladeType = {
  id: string;
  season: string;
  accoladeName: string;
  accoladeCategory: string;
};

export type PlayerManagerType = {
  id: string;
  agentName: string;
  companyName: string;
  startDate: string | null;
};

export type PlayerEligibilityRowType = {
  id: string;
  label: string;
  teamShortName: string | null;
  teamId: string | null;
  eligibilityType: string;
  season: string;
  eligibilityStatus: string;
};

export type PlayerFormFieldValue = {
  fieldName: string;
  label: string;
  value: string | number | null;
};

export type PlayerFormEntryType = {
  id: string;
  name: string;
  createdAt: string;
  createdBy: string;
  fields: PlayerFormFieldValue[];
};

export type ContractEndReasonOption = {
  code: string;
  label: string;
};

export type FormTemplateFieldType =
  | "StringInputType"
  | "DateInputType"
  | "IntegerInputType"
  | "SliderInputType";

export type FormTemplateField = {
  fieldId: string;
  fieldName: string;
  label: string;
  fieldType: FormTemplateFieldType;
  nullable: boolean;
  minValue?: number;
  maxValue?: number;
  minLength?: number;
  maxLength?: number;
};

export type FormTemplateType = {
  name: string;
  fields: FormTemplateField[];
};
