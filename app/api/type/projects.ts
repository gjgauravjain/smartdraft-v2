
export type ProjectType = {
  id: string;
  projectName: string;
  projectDesc: string;
  teamId: string;
  file: string | null;
  year: string;
  draftType: string;
  draftValueIndexType: string;
  biddingDiscountType: string;
  draftLadder: Record<string, number>;
  user: number;
};

export type DraftOptionType = {
  value: string;
  label: string;
  year: string;
};

export type ProjectSummaryClub = {
  id: number;
  name: string;
  shortName: string;
  image: string | null;
} | null;

export type ProjectSummaryDraftType = {
  value: string;
  label: string;
};

export type ProjectSummaryRow = {
  id: string;
  name: string;
  description: string;
  club: ProjectSummaryClub;
  draftType: ProjectSummaryDraftType;
  year: string;
  created: string | null;
  scenarioCount: number;
  transactionCount: number;
};

export type ListSpotLimits = {
  min: number;
  max: number;
};

export type ProjectsSummaryResponse = {
  projects: ProjectSummaryRow[];
  listSpotLimits: ListSpotLimits;
};