import { ProjectSummaryRow } from "@/app/api/type/projects";

export type ProjectsSortOption = "recent" | "name" | "year";

export type ProjectsListFilterState = {
  search: string;
  year: string;
  sort: ProjectsSortOption;
};

export type DeleteProjectTarget = {
  row: ProjectSummaryRow;
  nextCurrentName: string | null;
};
