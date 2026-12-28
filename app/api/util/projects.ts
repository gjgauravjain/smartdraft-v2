import {
  ProjectType,
  DraftOptionType,
  ProjectSummaryRow,
  ProjectsSummaryResponse,
} from "../type/projects";

export type CreateProjectPayload = {
  projectName: string;
  projectDescription: string;
  draftType: string;
  team: string;
  draftYear: string;
};

export const transformDraftOptions = (data: unknown): DraftOptionType[] => {
  if (!Array.isArray(data)) {
    return [];
  }

  return data.map((item) => ({
    value: item.draft_type,
    label: item.display_name,
    year: String(item.year),
  }));
};

export const transformCreateProjectPayload = ({
  projectName,
  projectDescription,
  draftType,
  team,
  draftYear,
}: CreateProjectPayload) => ({
  project_name: projectName,
  project_desc: projectDescription,
  teamid: team,
  year: draftYear,
  draft_type: draftType,
  bid_discounts: "",
  bidding_discount_type: "RULE_1",
  draft_value_index: "",
  draft_value_index_type: draftYear === "2025" ? "RULE_2" : "RULE_1",
});

export const transformProjectData = (project: any): ProjectType => ({
  id: project.id.toString(),
  projectName: project.project_name,
  projectDesc: project.project_desc,
  teamId: project.team_id?.toString?.() ?? project.teamid?.toString?.() ?? "",
  file: project.file ?? null,
  year: String(project.year ?? ""),
  draftType: project.draft_type,
  draftValueIndexType: project.draft_value_index_type ?? "",
  biddingDiscountType: project.bidding_discount_type ?? "",
  draftLadder: project.draft_ladder ?? {},
  user: project.user ?? 0,
});

export const transformProjectsData = (data: any[]): ProjectType[] => {
  if (!data) {
    return [];
  }
  return data.map(transformProjectData);
};

export const transformProjectSummaryRow = (row: any): ProjectSummaryRow => ({
  id: String(row.id),
  name: row.name,
  description: row.description ?? "",
  club: row.club
    ? {
        id: row.club.id,
        name: row.club.name,
        shortName: row.club.short_name,
        image: row.club.image ?? null,
      }
    : null,
  draftType: {
    value: row.draft_type?.value ?? "",
    label: row.draft_type?.label ?? "Unknown",
  },
  year: String(row.year ?? ""),
  created: row.created ?? null,
  scenarioCount: row.scenario_count ?? 0,
  transactionCount: row.transaction_count ?? 0,
});

export const transformProjectsSummaryResponse = (
  data: any,
): ProjectsSummaryResponse => ({
  projects: Array.isArray(data?.projects)
    ? data.projects.map(transformProjectSummaryRow)
    : [],
  listSpotLimits: {
    min: data?.list_spot_limits?.min ?? 1,
    max: data?.list_spot_limits?.max ?? 10,
  },
});

export const transformRenamePayload = ({
  name,
  description,
}: {
  name: string;
  description: string;
}) => ({ name, description });

export const projectSummaryRowToProjectType = (
  row: ProjectSummaryRow,
): ProjectType => ({
  id: row.id,
  projectName: row.name,
  projectDesc: row.description,
  teamId: row.club?.id?.toString() ?? "",
  file: null,
  year: row.year,
  draftType: row.draftType.value,
  draftValueIndexType: "",
  biddingDiscountType: "",
  draftLadder: {},
  user: 0,
});