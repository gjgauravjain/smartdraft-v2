/* eslint-disable @typescript-eslint/no-explicit-any */
import {
  PlayerImportCandidate,
  PlayerImportConfirmResult,
  PlayerImportCurrentData,
  PlayerImportExactMatchRow,
  PlayerImportFile,
  PlayerImportMatchedPlayer,
  PlayerImportMatchIncomingData,
  PlayerImportMergePreviewRow,
  PlayerImportNewIncomingData,
  PlayerImportNewPlayerRow,
  PlayerImportPotentialMatchRow,
  PlayerImportPreview,
  PlayerImportSelection,
  PlayerImportSummary,
} from "../type/player-import";

export const transformPlayerImportFiles = (data: any): PlayerImportFile[] => {
  const files = data?.files ?? [];
  return files.map((item: any) => ({
    fileName: item?.filename ?? "",
    lastModified: item?.last_modified ?? "",
    size: item?.size ?? 0,
  }));
};

const transformCurrentData = (data: any): PlayerImportCurrentData => ({
  firstName: data?.first_name ?? "",
  lastName: data?.last_name ?? "",
  dateOfBirth: data?.date_of_birth ?? null,
  externalId: data?.external_id ?? null,
  height: data?.height ?? null,
  weight: data?.weight ?? null,
  position: data?.position ?? null,
  juniorTeam: data?.junior_team ?? null,
});

const transformMatchIncomingData = (data: any): PlayerImportMatchIncomingData => ({
  firstName: data?.firstName ?? "",
  surname: data?.surname ?? "",
  dateOfBirth: data?.dateOfBirth ?? null,
  providerId: data?.providerId ?? null,
  heightInCm: data?.heightInCm ?? null,
  weightInKg: data?.weightInKg ?? null,
  juniorTeam: data?.recruitedFrom ?? null,
  team: data?.team ?? null,
  teamId: data?.team_id ?? null,
});

const transformNewIncomingData = (data: any): PlayerImportNewIncomingData => ({
  ...transformMatchIncomingData(data),
  id: data?.id ?? null,
  season: data?.season ?? null,
  jumperNumber: data?.jumperNumber ?? null,
  position: data?.position ?? null,
  draftYear: data?.draftYear ?? null,
  draftType: data?.draftType ?? null,
  draftPosition: data?.draftPosition ?? null,
  debutYear: data?.debutYear ?? null,
  dataAccessed: data?.data_accessed ?? null,
});

const transformMatchedPlayer = (data: any): PlayerImportMatchedPlayer => ({
  playerId: data?.player_id ?? "",
  name: data?.name ?? "",
  currentData: transformCurrentData(data?.current_data),
});

const transformCandidate = (data: any): PlayerImportCandidate => ({
  playerId: data?.player_id ?? "",
  name: data?.name ?? "",
  matchConfidence: data?.match_confidence ?? 0,
  currentData: transformCurrentData(data?.current_data),
});

const transformNewPlayerRow = (item: any): PlayerImportNewPlayerRow => ({
  row: item?.row ?? 0,
  importData: transformNewIncomingData(item?.import_data),
});

const transformExactMatchRow = (item: any): PlayerImportExactMatchRow => ({
  row: item?.row ?? 0,
  importData: transformMatchIncomingData(item?.import_data),
  match: transformMatchedPlayer(item?.match),
});

const transformPotentialMatchRow = (
  item: any,
): PlayerImportPotentialMatchRow => ({
  row: item?.row ?? 0,
  importData: transformMatchIncomingData(item?.import_data),
  matches: (item?.matches ?? []).map(transformCandidate),
});

const transformSummary = (data: any): PlayerImportSummary => ({
  exactMatches: data?.exact_matches ?? 0,
  newPlayers: data?.new_players ?? 0,
  potentialMatches: data?.potential_matches ?? 0,
  totalRows: data?.total_rows ?? 0,
});

export const transformPlayerImportPreview = (data: any): PlayerImportPreview => ({
  summary: transformSummary(data?.summary),
  newPlayers: (data?.matches?.new_players ?? []).map(transformNewPlayerRow),
  exactMatches: (data?.matches?.exact_matches ?? []).map(transformExactMatchRow),
  potentialMatches: (data?.matches?.potential_matches ?? []).map(
    transformPotentialMatchRow,
  ),
});

export const buildPlayerImportSelectionBody = (
  selections: PlayerImportSelection[],
) =>
  selections.map((item) => ({
    row: item.row,
    player_id: item.playerId || null,
    merge_fields: item.mergeFields || [],
  }));

export const transformPlayerImportMergePreview = (
  data: any,
): PlayerImportMergePreviewRow[] => {
  const previews = data?.previews ?? [];
  return previews.map((item: any) => ({
    id: `${item?.player_id}-${item?.row}`,
    row: item?.row ?? 0,
    playerId: item?.player_id ?? null,
    finalData: transformCurrentData(item?.final_data),
  }));
};

export const transformPlayerImportConfirmResult = (
  data: any,
): PlayerImportConfirmResult => ({
  added: data?.added ?? 0,
  updated: data?.updated ?? 0,
  failures: (data?.failures ?? []).map((failure: any) => failure?.message ?? ""),
});
