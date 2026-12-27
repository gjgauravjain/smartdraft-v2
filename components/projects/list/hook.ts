import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import {
  useDeleteProject,
  useGetProjects,
  useGetProjectsSummary,
} from "@/app/api/react-query/projects";
import { ProjectSummaryRow, ProjectType } from "@/app/api/type/projects";
import { getErrorMessage } from "@/lib/api-client";
import { routeUrl } from "@/lib/route-url";
import { useCapabilities } from "@/lib/capabilities";
import { useAppState } from "@/store/useStore";
import { ProjectRenameTarget } from "@/components/projects/type";
import { DeleteProjectTarget, ProjectsListFilterState } from "./type";
import {
  filterProjectRows,
  getNextCurrentProjectName,
  getYearFilterOptions,
  PROJECTS_PAGE_SIZE,
  sortProjectRows,
} from "./util";

export const useProjectsList = () => {
  const router = useRouter();
  const { canChange } = useCapabilities();
  const {
    currentProject,
    setCurrentProject,
    selectedTeam,
    setSelectedProject,
  } = useAppState();

  const {
    data: summary,
    isLoading,
    isError,
    refetch,
  } = useGetProjectsSummary();
  const { data: legacyProjects = [] } = useGetProjects();
  const deleteProject = useDeleteProject();

  const [filters, setFilters] = useState<ProjectsListFilterState>({
    search: "",
    year: "all",
    sort: "recent",
  });
  const [visibleCount, setVisibleCount] = useState(PROJECTS_PAGE_SIZE);
  const [createOpen, setCreateOpen] = useState(false);
  const [renameTarget, setRenameTarget] = useState<ProjectRenameTarget | null>(
    null,
  );
  const [deleteTarget, setDeleteTarget] = useState<DeleteProjectTarget | null>(
    null,
  );
  const [listSpotsTarget, setListSpotsTarget] =
    useState<ProjectSummaryRow | null>(null);

  const rows = summary?.projects ?? [];
  const listSpotLimits = summary?.listSpotLimits ?? { min: 1, max: 10 };

  const filteredRows = useMemo(
    () => filterProjectRows(rows, filters.search, filters.year),
    [rows, filters.search, filters.year],
  );

  const currentRow = useMemo(
    () => filteredRows.find((row) => row.id === currentProject) ?? null,
    [filteredRows, currentProject],
  );

  const sortedRestRows = useMemo(() => {
    const rest = filteredRows.filter((row) => row.id !== currentProject);
    return sortProjectRows(rest, filters.sort);
  }, [filteredRows, currentProject, filters.sort]);

  const yearOptions = useMemo(() => getYearFilterOptions(rows), [rows]);

  const visibleRestRows = sortedRestRows.slice(0, visibleCount);
  const hasMore = sortedRestRows.length > visibleRestRows.length;

  const setSearch = (search: string) => {
    setFilters((prev) => ({ ...prev, search }));
    setVisibleCount(PROJECTS_PAGE_SIZE);
  };

  const setYear = (year: string) => {
    setFilters((prev) => ({ ...prev, year }));
    setVisibleCount(PROJECTS_PAGE_SIZE);
  };

  const setSort = (sort: ProjectsListFilterState["sort"]) => {
    setFilters((prev) => ({ ...prev, sort }));
    setVisibleCount(PROJECTS_PAGE_SIZE);
  };

  const clearFilters = () => {
    setFilters({ search: "", year: "all", sort: "recent" });
    setVisibleCount(PROJECTS_PAGE_SIZE);
  };

  const showMore = () => setVisibleCount((prev) => prev + PROJECTS_PAGE_SIZE);

  const canManage = canChange("draft");

  const openProject = (row: ProjectSummaryRow) => {
    const legacyProject = legacyProjects.find(
      (project: ProjectType) => project.id === row.id,
    );

    if (legacyProject) {
      setSelectedProject(legacyProject);
    }
    setCurrentProject(row.id);
    toast.success(`Current project: ${row.name}`);
    router.push(routeUrl.draftPick);
  };

  const openCreate = () => setCreateOpen(true);

  const openRename = (row: ProjectSummaryRow) => {
    setRenameTarget({
      id: row.id,
      name: row.name,
      description: row.description,
      draftTypeLabel: row.draftType.label,
      year: row.year,
      clubName: row.club?.name ?? "—",
    });
  };

  const closeRename = () => setRenameTarget(null);

  const openDelete = (row: ProjectSummaryRow) => {
    setDeleteTarget({
      row,
      nextCurrentName: getNextCurrentProjectName(rows, row.id, currentProject),
    });
  };

  const closeDelete = () => setDeleteTarget(null);

  const openListSpots = (row: ProjectSummaryRow) => setListSpotsTarget(row);
  const closeListSpots = () => setListSpotsTarget(null);

  const handleCreated = (project: ProjectType) => {
    setSelectedProject(project);
    setCurrentProject(project.id);
  };

  const [deleteError, setDeleteError] = useState<string | null>(null);

  const handleConfirmDelete = () => {
    if (!deleteTarget) return;
    setDeleteError(null);

    deleteProject.mutate(deleteTarget.row.id, {
      onSuccess: () => {
        if (deleteTarget.row.id === currentProject) {
          const nextProject = legacyProjects.find(
            (project: ProjectType) => project.id !== deleteTarget.row.id,
          );
          setSelectedProject(nextProject ?? null);
          setCurrentProject(nextProject?.id ?? "");
        }
        toast.success(`Deleted ${deleteTarget.row.name}`);
        setDeleteTarget(null);
      },
      onError: (error) => {
        setDeleteError(getErrorMessage(error, "Failed to delete project"));
        refetch();
      },
    });
  };

  return {
    isLoading,
    isError,
    refetch,
    currentRow,
    visibleRestRows,
    totalCount: rows.length,
    filteredCount: filteredRows.length,
    hasMore,
    showMore,
    filters,
    setSearch,
    setYear,
    setSort,
    clearFilters,
    yearOptions,
    canManage,
    currentProject,
    selectedTeam,
    openProject,
    createOpen,
    setCreateOpen,
    openCreate,
    handleCreated,
    renameTarget,
    openRename,
    closeRename,
    deleteTarget,
    openDelete,
    closeDelete,
    handleConfirmDelete,
    isDeleting: deleteProject.isPending,
    deleteError,
    listSpotsTarget,
    openListSpots,
    closeListSpots,
    listSpotLimits,
  };
};
