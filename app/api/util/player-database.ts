/* eslint-disable @typescript-eslint/no-explicit-any */
import {
  PlayerDatabaseAwardCategoryOption,
  PlayerDatabaseClubOption,
  PlayerDatabaseDetails,
  PlayerDatabaseEligibilityTypeOption,
  PlayerDatabaseListParams,
  PlayerDatabaseListResponse,
  PlayerDatabaseNamedOption,
  PlayerDatabaseOption,
  PlayerDatabaseOptions,
  PlayerDatabasePositionOption,
  PlayerDatabaseRow,
} from "../type/player-database";

const transformOption = (item: any): PlayerDatabaseOption => ({
  value: String(item?.value ?? ""),
  label: item?.label ?? "",
});

const transformNamedOption = (item: any): PlayerDatabaseNamedOption => ({
  id: item?.id ?? 0,
  value: String(item?.value ?? ""),
  label: item?.label ?? "",
});

const transformClubOption = (item: any): PlayerDatabaseClubOption => ({
  id: item?.id ?? 0,
  value: String(item?.value ?? ""),
  label: item?.label ?? "",
  shortLabel: item?.short_label ?? "",
});

const transformPositionOption = (item: any): PlayerDatabasePositionOption => ({
  value: item?.value ?? "",
  label: item?.label ?? "",
  shortLabel: item?.short_label ?? "",
});

const transformEligibilityTypeOption = (
  item: any,
): PlayerDatabaseEligibilityTypeOption => ({
  value: item?.value ?? "",
  label: item?.label ?? "",
  requiresClub: !!item?.requires_club,
});

const transformAwardCategoryOption = (
  item: any,
): PlayerDatabaseAwardCategoryOption => ({
  value: item?.value ?? "",
  label: item?.label ?? "",
  names: (item?.names ?? []).map(transformOption),
});

const transformRow = (item: any): PlayerDatabaseRow => ({
  id: item?.id ?? 0,
  displayName: item?.display_name ?? "",
  firstName: item?.first_name ?? "",
  lastName: item?.last_name ?? "",
  position: item?.position ?? null,
  positionLabel: item?.position_label ?? "",
  positionShortLabel: item?.position_short_label ?? "",
  secondaryPosition: item?.secondary_position ?? null,
  secondaryPositionLabel: item?.secondary_position_label ?? null,
  secondaryPositionShortLabel: item?.secondary_position_short_label ?? null,
  juniorTeam: item?.junior_team ?? null,
  height: item?.height ?? null,
  dateOfBirth: item?.date_of_birth ?? null,
  age: item?.age ?? null,
  currentClub: item?.current_club
    ? { id: item.current_club.id, shortName: item.current_club.short_name }
    : null,
  contractEndSeason: item?.contract_end_season ?? null,
  contractTypeDescription: item?.contract_type_description ?? null,
  agentName: item?.agent_name ?? null,
  agentCompany: item?.agent_company ?? null,
  eligibilityTags: (item?.eligibility_tags ?? []).map((tag: any) => ({
    type: tag?.type ?? "",
    season: tag?.season ?? 0,
    label: tag?.label ?? "",
    shortLabel: tag?.short_label ?? "",
  })),
});

export const transformPlayerDatabaseList = (
  data: any,
): PlayerDatabaseListResponse => ({
  count: data?.count ?? 0,
  page: data?.page ?? 1,
  pageSize: data?.page_size ?? 50,
  results: (data?.results ?? []).map(transformRow),
});

export const transformPlayerDatabaseOptions = (
  data: any,
): PlayerDatabaseOptions => ({
  clubs: (data?.clubs ?? []).map(transformClubOption),
  positions: (data?.positions ?? []).map(transformPositionOption),
  contractEndSeasons: data?.contract_end_seasons ?? [],
  eligibilityTypes: (data?.eligibility_types ?? []).map(
    transformEligibilityTypeOption,
  ),
  eligibilitySeasons: data?.eligibility_seasons ?? [],
  agents: (data?.agents ?? []).map(transformNamedOption),
  companies: (data?.companies ?? []).map(transformNamedOption),
  preferredFeet: (data?.preferred_feet ?? []).map(transformOption),
  states: (data?.states ?? []).map(transformOption),
  eligibilityStatuses: (data?.eligibility_statuses ?? []).map(
    transformOption,
  ),
  contractTypes: (data?.contract_types ?? []).map(transformOption),
  contractEndReasons: (data?.contract_end_reasons ?? []).map(transformOption),
  awardCategories: (data?.award_categories ?? []).map(
    transformAwardCategoryOption,
  ),
});

export const transformPlayerDatabaseDetails = (
  data: any,
): PlayerDatabaseDetails => ({
  id: data?.id ?? 0,
  displayName: data?.display_name ?? "",
  firstName: data?.first_name ?? "",
  lastName: data?.last_name ?? "",
  preferredFirstName: data?.preferred_first_name ?? null,
  preferredLastName: data?.preferred_last_name ?? null,
  dateOfBirth: data?.date_of_birth ?? null,
  height: data?.height ?? null,
  state: data?.state ?? null,
  stateLabel: data?.state_label ?? null,
  position: data?.position ?? "",
  positionLabel: data?.position_label ?? "",
  positionShortLabel: data?.position_short_label ?? "",
  secondaryPosition: data?.secondary_position ?? null,
  secondaryPositionLabel: data?.secondary_position_label ?? null,
  secondaryPositionShortLabel: data?.secondary_position_short_label ?? null,
  preferredFoot: data?.preferred_foot ?? null,
  preferredFootLabel: data?.preferred_foot_label ?? null,
  juniorTeam: data?.junior_team ?? null,
  externalId: data?.external_id ?? null,
});

export const buildPlayerDatabaseListQueryString = (
  params: PlayerDatabaseListParams,
): string => {
  const search = new URLSearchParams();
  search.set("page", String(params.page));
  search.set("page_size", String(params.pageSize));
  if (params.sort) search.set("sort", params.sort);
  if (params.q.trim()) search.set("q", params.q.trim());

  const { filters } = params;
  if (filters.clubId) search.set("club_id", filters.clubId);
  if (filters.position) search.set("position", filters.position);
  if (filters.contractEndSeason)
    search.set("contract_end_season", filters.contractEndSeason);
  if (filters.eligibilityType)
    search.set("eligibility_type", filters.eligibilityType);
  if (filters.eligibilitySeason)
    search.set("eligibility_season", filters.eligibilitySeason);
  if (filters.ageMin) search.set("age_min", filters.ageMin);
  if (filters.ageMax) search.set("age_max", filters.ageMax);
  if (filters.agentId) search.set("agent_id", filters.agentId);
  if (filters.agentCompanyId)
    search.set("agent_company_id", filters.agentCompanyId);
  if (filters.juniorTeam) search.set("junior_team", filters.juniorTeam);

  return search.toString();
};
