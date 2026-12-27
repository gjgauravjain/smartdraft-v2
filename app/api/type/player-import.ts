export type PlayerImportFile = {
  fileName: string;
  lastModified: string;
  size: number;
};

export type PlayerImportCurrentData = {
  firstName: string;
  lastName: string;
  dateOfBirth: string | null;
  externalId: string | null;
  height: number | string | null;
  weight: number | string | null;
  position: string | null;
  juniorTeam: string | null;
};

export type PlayerImportMatchIncomingData = {
  firstName: string;
  surname: string;
  dateOfBirth: string | null;
  providerId: string | null;
  heightInCm: number | string | null;
  weightInKg: number | string | null;
  juniorTeam: string | null;
  team: string | null;
  teamId: string | null;
};

export type PlayerImportNewIncomingData = PlayerImportMatchIncomingData & {
  id: string | null;
  season: string | null;
  jumperNumber: string | null;
  position: string | null;
  draftYear: string | null;
  draftType: string | null;
  draftPosition: string | null;
  debutYear: string | null;
  dataAccessed: string | null;
};

export type PlayerImportNewPlayerRow = {
  row: number;
  importData: PlayerImportNewIncomingData;
};

export type PlayerImportMatchedPlayer = {
  playerId: string;
  name: string;
  currentData: PlayerImportCurrentData;
};

export type PlayerImportExactMatchRow = {
  row: number;
  importData: PlayerImportMatchIncomingData;
  match: PlayerImportMatchedPlayer;
};

export type PlayerImportCandidate = {
  playerId: string;
  name: string;
  matchConfidence: number;
  currentData: PlayerImportCurrentData;
};

export type PlayerImportPotentialMatchRow = {
  row: number;
  importData: PlayerImportMatchIncomingData;
  matches: PlayerImportCandidate[];
};

export type PlayerImportSummary = {
  exactMatches: number;
  newPlayers: number;
  potentialMatches: number;
  totalRows: number;
};

export type PlayerImportPreview = {
  summary: PlayerImportSummary;
  newPlayers: PlayerImportNewPlayerRow[];
  exactMatches: PlayerImportExactMatchRow[];
  potentialMatches: PlayerImportPotentialMatchRow[];
};

export const PLAYER_IMPORT_MERGE_FIELDS = [
  "firstName",
  "lastName",
  "dateOfBirth",
  "externalId",
  "height",
  "weight",
  "juniorTeam",
] as const;

export type PlayerImportMergeField = (typeof PLAYER_IMPORT_MERGE_FIELDS)[number];

export type PlayerImportSelection = {
  row: number;
  playerId: string | null;
  mergeFields: PlayerImportMergeField[];
};

export type PlayerImportMergePreviewRow = {
  id: string;
  row: number;
  playerId: string | null;
  finalData: PlayerImportCurrentData;
};

export type PlayerImportConfirmResult = {
  added: number;
  updated: number;
  failures: string[];
};
