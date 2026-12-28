import { ProjectSummaryRow } from "@/app/api/type/projects";
import { ProjectsSortOption } from "./type";

export const PROJECTS_PAGE_SIZE = 25;

export const PROJECTS_SORT_OPTIONS: { value: ProjectsSortOption; label: string }[] = [
  { value: "recent", label: "Most recent" },
  { value: "name", label: "Name A to Z" },
  { value: "year", label: "Draft year" },
];

const byRecent = (a: ProjectSummaryRow, b: ProjectSummaryRow) =>
  (b.created ?? "").localeCompare(a.created ?? "") || Number(b.id) - Number(a.id);

export const sortProjectRows = (
  rows: ProjectSummaryRow[],
  sort: ProjectsSortOption,
): ProjectSummaryRow[] => {
  const sorted = [...rows];

  if (sort === "name") {
    return sorted.sort(
      (a, b) =>
        a.name.localeCompare(b.name, undefined, { sensitivity: "base" }) ||
        byRecent(a, b),
    );
  }

  if (sort === "year") {
    return sorted.sort(
      (a, b) => Number(b.year) - Number(a.year) || byRecent(a, b),
    );
  }

  return sorted.sort(byRecent);
};

export const filterProjectRows = (
  rows: ProjectSummaryRow[],
  search: string,
  year: string,
): ProjectSummaryRow[] => {
  const term = search.trim().toLowerCase();

  return rows.filter((row) => {
    const matchesSearch =
      !term ||
      row.name.toLowerCase().includes(term) ||
      row.description.toLowerCase().includes(term);

    const matchesYear = year === "all" || row.year === year;

    return matchesSearch && matchesYear;
  });
};

export const getYearFilterOptions = (rows: ProjectSummaryRow[]) => {
  const years = Array.from(new Set(rows.map((row) => row.year))).sort(
    (a, b) => Number(b) - Number(a),
  );

  return [
    { value: "all", label: "All years" },
    ...years.map((year) => ({ value: year, label: year })),
  ];
};

const CREATED_MONTHS = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

export const formatProjectCreatedDate = (created: string | null): string => {
  if (!created) return "—";

  const [year, month, day] = created.slice(0, 10).split("-");
  const monthLabel = CREATED_MONTHS[Number(month) - 1];
  if (!monthLabel) return "—";

  return `${Number(day)} ${monthLabel} ${year}`;
};

export const getNextCurrentProjectName = (
  rows: ProjectSummaryRow[],
  deletedId: string,
  currentProjectId: string,
): string | null => {
  if (deletedId !== currentProjectId) return null;

  const remaining = rows.filter((row) => row.id !== deletedId);
  return remaining[0]?.name ?? null;
};

export const getProjectDeleteDescription = (row: ProjectSummaryRow) => {
  if (row.scenarioCount === 0 && row.transactionCount === 0) {
    return "Nothing else is deleted with it.";
  }

  const scenarioLabel = `${row.scenarioCount} scenario${row.scenarioCount === 1 ? "" : "s"}`;
  const transactionLabel = `${row.transactionCount} transaction${row.transactionCount === 1 ? "" : "s"}`;

  return `This also deletes ${scenarioLabel} and ${transactionLabel}.`;
};
