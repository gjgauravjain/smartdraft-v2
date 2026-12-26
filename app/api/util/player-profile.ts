import {
  ContractEndReasonOption,
  FormTemplateType,
  PlayerAccoladeType,
  PlayerAvailabilitySeason,
  PlayerContractType,
  PlayerEligibilityRowType,
  PlayerFormEntryType,
  PlayerManagerType,
  PlayerProfileType,
  PlayerRankingRow,
  PlayerStatsSeasonType,
  PlayerStatsSummaryType,
  StatPreset,
  StatPresetField,
  StatsPresetsType,
} from "../type/player-profile";

const transformStatField = (field: any): StatPresetField => ({
  fieldName: field?.field_name ?? "",
  shortName: field?.short_name ?? "",
  displayName: field?.display_name ?? "",
  format: field?.format ?? "",
  unit: field?.unit ?? "",
});

const transformPreset = (preset: any): StatPreset => ({
  positionCode: preset?.position_code ?? "",
  displayName: preset?.display_name ?? "",
  stats: Array.isArray(preset?.stats) ? preset.stats.map(transformStatField) : [],
});

export const transformPlayerProfile = (data: any): PlayerProfileType => ({
  id: String(data.id),
  photoUrl: data.photo_url ?? null,
  firstName: data.first_name ?? "",
  preferredFirstName: data.preferred_first_name ?? "",
  lastName: data.last_name ?? "",
  preferredLastName: data.preferred_last_name ?? "",
  heroClub: data.hero_club
    ? {
        teamId: String(data.hero_club.team_id ?? ""),
        shortName: data.hero_club.short_name ?? "",
        colour: data.hero_club.colour ?? null,
        isCurrent: Boolean(data.hero_club.is_current),
      }
    : null,
  contractStatusLabel: data.contract_status_label ?? "",
  age: data.age ?? null,
  dateOfBirth: data.date_of_birth ?? null,
  height: data.height ?? null,
  preferredFoot: data.preferred_foot ?? null,
  state: data.state ?? null,
  juniorTeam: data.junior_team ?? null,
  position: data.position ?? null,
  secondaryPosition: data.secondary_position ?? null,
  externalId: data.external_id ?? null,
  eligibility: Array.isArray(data.eligibility)
    ? data.eligibility.map((item: any) => ({
        shortLabel: item?.short_label ?? "",
        label: item?.label ?? "",
      }))
    : [],
  awardsSummary: Array.isArray(data.awards_summary)
    ? data.awards_summary.map((item: any) => ({
        name: item?.name ?? "",
        count: item?.count ?? 0,
        seasonsLabel: item?.seasons_label ?? "",
      }))
    : [],
  currentManagementAllocation: transformPlayerManager(
    data.current_management_allocation,
  ),
});

export const transformPlayerStatsSummary = (
  data: any,
): PlayerStatsSummaryType => ({
  career: {
    games: data?.career?.games ?? 0,
    goals: data?.career?.goals ?? 0,
    averageGoals: data?.career?.average_goals ?? 0,
    averageDisposals: data?.career?.average_disposals ?? 0,
  },
  defaultPreset: transformPreset(data?.default_preset),
  recentGames: Array.isArray(data?.recent_games)
    ? data.recent_games.map((game: any) => ({
        roundName: game?.round_name ?? "",
        opponent: game?.opponent ?? "",
        stats: game?.stats ?? {},
      }))
    : [],
  seasons: Array.isArray(data?.seasons)
    ? data.seasons.map((season: any) => ({
        season: String(season?.season ?? ""),
        teamName: season?.team_name ?? "",
        teamShortName: season?.team_short_name ?? "",
        gamesPlayed: season?.games_played ?? 0,
        averages: season?.averages ?? {},
        competitionCode: season?.competition?.code,
      }))
    : [],
  availability: Array.isArray(data?.availability)
    ? data.availability.map(
        (season: any): PlayerAvailabilitySeason => ({
          season: String(season?.season ?? ""),
          teamName: season?.team_name ?? "",
          teamShortName: season?.team_short_name ?? "",
          gamesPlayed: season?.games_played ?? 0,
          teamGamesPlayed: season?.team_games_played ?? 0,
          pct: season?.pct ?? 0,
          competitionCode: season?.competition?.code,
          rounds: Array.isArray(season?.rounds)
            ? season.rounds.map((round: any) => ({
                round: String(round?.round ?? ""),
                roundName: round?.round_name ?? "",
                opponent: round?.opponent ?? "",
                status: round?.status ?? "no_game",
                isFinal: Boolean(round?.is_final),
              }))
            : [],
        }),
      )
    : [],
});

export const transformPlayerStatsSeason = (
  data: any,
): PlayerStatsSeasonType => ({
  season: String(data?.season ?? ""),
  rounds: Array.isArray(data?.rounds)
    ? data.rounds.map((round: any) => ({
        roundName: round?.round_name ?? "",
        date: round?.date ?? "",
        opponent: round?.opponent ?? "",
        venue: round?.venue ?? "",
        stats: round?.stats ?? {},
      }))
    : [],
});

export const transformStatsPresets = (data: any): StatsPresetsType => ({
  presets: Array.isArray(data?.presets) ? data.presets.map(transformPreset) : [],
  defaultPositionCode: data?.default_preset?.position_code ?? "",
});

export const transformPlayerRankings = (data: any): PlayerRankingRow[] =>
  Array.isArray(data?.rankings)
    ? data.rankings.map((item: any) => ({
        rankingListId: String(item?.ranking_list_id ?? ""),
        name: item?.name ?? "",
        ranking: item?.ranking ?? 0,
        tier: item?.tier ?? null,
        total: item?.total ?? 0,
      }))
    : [];

export const transformPlayerContracts = (data: any): PlayerContractType[] => {
  const list = Array.isArray(data) ? data : [];

  return list.map((item: any) => ({
    id: String(item?.id ?? ""),
    teamShortName: item?.team_short_name ?? "",
    startSeason: String(item?.start_season ?? ""),
    endSeason: String(item?.end_season ?? ""),
    contractType: item?.contract_type ?? "",
    contractTypeDescription: item?.contract_type_description ?? "",
    signingDate: item?.signing_date ?? null,
    contractEndReason: item?.contract_end_reason ?? null,
    contractEndReasonDescription: item?.contract_end_reason_description ?? null,
    isCurrent: Boolean(item?.is_current),
  }));
};

export const transformPlayerAccolades = (data: any): PlayerAccoladeType[] => {
  const list = Array.isArray(data) ? data : [];

  return list.map((item: any) => ({
    id: String(item?.id ?? ""),
    season: String(item?.season ?? ""),
    accoladeName: item?.accolade_name ?? "",
    accoladeCategory: item?.accolade_category ?? "",
  }));
};

export const transformPlayerManager = (
  data: any,
): PlayerManagerType | null => {
  if (!data) return null;

  return {
    id: String(data.id ?? ""),
    agentName: data.agent_name ?? "",
    companyName: data.company_name ?? "",
    startDate: data.start_date ?? null,
  };
};

export const transformPlayerEligibilityRows = (
  data: any,
): PlayerEligibilityRowType[] => {
  const list = Array.isArray(data) ? data : [];

  return list.map((item: any) => ({
    id: String(item?.id ?? ""),
    label: item?.label ?? "",
    teamShortName: item?.team_short_name ?? null,
    teamId: item?.team_id === null || item?.team_id === undefined ? null : String(item.team_id),
    eligibilityType: item?.eligibility_type ?? "",
    season: String(item?.season ?? ""),
    eligibilityStatus: item?.eligibility_status ?? "",
  }));
};

export const transformPlayerForms = (data: any): PlayerFormEntryType[] => {
  const list = Array.isArray(data) ? data : [];

  return list.map((item: any) => ({
    id: String(item?.id ?? ""),
    name: item?.name ?? "",
    createdAt: item?.created_at ?? "",
    createdBy: formatCreatedBy(item?.created_by),
    fields: Array.isArray(item?.fields)
      ? item.fields.map((field: any) => ({
          fieldName: field?.id ?? field?.schema?.field_id ?? field?.field_name ?? "",
          label:
            field?.schema?.field_label ??
            field?.schema?.field_name ??
            field?.label ??
            "",
          value: field?.value ?? null,
        }))
      : [],
  }));
};

const formatCreatedBy = (createdBy: any): string => {
  if (!createdBy) return "";
  if (typeof createdBy === "string") return createdBy;

  const name = [createdBy.first_name, createdBy.last_name]
    .filter(Boolean)
    .join(" ");
  return name || createdBy.email || "";
};

export const transformContractEndReasons = (
  data: any,
): ContractEndReasonOption[] => {
  const list = Array.isArray(data?.end_reasons) ? data.end_reasons : [];

  return list.map((item: any) => ({
    code: item?.code ?? "",
    label: item?.label ?? "",
  }));
};

export const transformContractTypeOptions = (
  data: any,
): Record<string, string> => data ?? {};

export const transformFormTemplates = (data: any): FormTemplateType[] => {
  const list = Array.isArray(data) ? data : [];

  return list.map((template: any) => ({
    name: template?.name ?? "",
    fields: Array.isArray(template?.fields)
      ? template.fields.map((field: any) => ({
          fieldId: String(field?.field_id ?? field?.id ?? ""),
          fieldName: field?.field_name ?? "",
          label: field?.label ?? field?.field_name ?? "",
          fieldType: field?.field_type ?? "StringInputType",
          nullable: Boolean(field?.nullable),
          minValue: field?.min_value ?? undefined,
          maxValue: field?.max_value ?? undefined,
          minLength: field?.min_length ?? undefined,
          maxLength: field?.max_length ?? undefined,
        }))
      : [],
  }));
};
