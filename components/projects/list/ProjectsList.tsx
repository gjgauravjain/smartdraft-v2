"use client";

import { Button } from "@/components/ui/button";
import { ErrorState } from "@/components/common/ErrorState";
import { MobileHeader } from "@/components/common/MobileHeader";
import { useIsMobile } from "@/hooks/use-mobile";
import { ProjectFormModal } from "@/components/projects/ProjectFormModal";
import { useProjectsList } from "./hook";
import { ProjectsPageHeader } from "./ProjectsPageHeader";
import { ProjectsToolbar } from "./ProjectsToolbar";
import { ProjectsTable } from "./ProjectsTable";
import { ProjectsTableSkeleton } from "./ProjectsTableSkeleton";
import { ProjectMobileList } from "./ProjectMobileList";
import { DeleteProjectDialog } from "./DeleteProjectDialog";
import { ListSpotsDialog } from "./ListSpotsDialog";

const ProjectsList = () => {
  const {
    isLoading,
    isError,
    refetch,
    currentRow,
    visibleRestRows,
    totalCount,
    filteredCount,
    hasMore,
    showMore,
    filters,
    setSearch,
    setYear,
    setSort,
    clearFilters,
    yearOptions,
    canManage,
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
    isDeleting,
    deleteError,
    listSpotsTarget,
    openListSpots,
    closeListSpots,
    listSpotLimits,
  } = useProjectsList();

  const isMobile = useIsMobile();

  const dialogs = (
    <>
      <ProjectFormModal
        open={createOpen}
        onOpenChange={setCreateOpen}
        defaultTeamId={selectedTeam?.id}
        onCreated={handleCreated}
      />
      <ProjectFormModal
        open={!!renameTarget}
        onOpenChange={(open) => !open && closeRename()}
        project={renameTarget}
      />
      <DeleteProjectDialog
        target={deleteTarget}
        error={deleteError}
        isLoading={isDeleting}
        onClose={closeDelete}
        onConfirm={handleConfirmDelete}
      />
      <ListSpotsDialog
        project={listSpotsTarget}
        limits={listSpotLimits}
        canSave={canManage}
        onClose={closeListSpots}
      />
    </>
  );

  if (isLoading) {
    return (
      <div className="flex flex-1 flex-col overflow-hidden">
        <div className="flex-1 overflow-auto bg-muted p-5">
          <ProjectsTableSkeleton rows={6} />
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="flex flex-1 flex-col overflow-hidden">
        <div className="flex-1 overflow-auto bg-muted p-5">
          <ErrorState
            message="Could not load your projects. Try again."
            onRetry={refetch}
          />
        </div>
      </div>
    );
  }

  if (isMobile) {
    return (
      <>
        <MobileHeader title="Projects" />
        <div className="flex-1 overflow-auto p-2.5">
          <ProjectsToolbar
            filters={filters}
            yearOptions={yearOptions}
            filteredCount={filteredCount}
            totalCount={totalCount}
            onSearchChange={setSearch}
            onYearChange={setYear}
            onSortChange={setSort}
            onClearFilters={clearFilters}
          />
          {canManage && (
            <Button size="sm" onClick={openCreate} className="mb-2.5 w-full">
              New project
            </Button>
          )}
          <ProjectMobileList
            currentRow={currentRow}
            restRows={visibleRestRows}
            canManage={canManage}
            hasMore={hasMore}
            onShowMore={showMore}
            onOpen={openProject}
            onListSpots={openListSpots}
            onRename={openRename}
            onDelete={openDelete}
          />
        </div>
        {dialogs}
      </>
    );
  }

  return (
    <div className="flex flex-1 flex-col overflow-hidden">
      <ProjectsPageHeader
        totalCount={totalCount}
        canManage={canManage}
        onNewProject={openCreate}
      />
      <div className="flex-1 overflow-auto bg-muted p-5">
        <ProjectsToolbar
          filters={filters}
          yearOptions={yearOptions}
          filteredCount={filteredCount}
          totalCount={totalCount}
          onSearchChange={setSearch}
          onYearChange={setYear}
          onSortChange={setSort}
          onClearFilters={clearFilters}
        />

        {filteredCount === 0 ? (
          <div className="flex flex-col items-center gap-2 py-16 text-center text-muted-foreground">
            <p className="text-sm font-semibold">No projects found</p>
            <p className="text-xs">Try a different search or year.</p>
            <Button variant="outline" size="sm" onClick={clearFilters}>
              Clear filters
            </Button>
          </div>
        ) : (
          <>
            <ProjectsTable
              currentRow={currentRow}
              restRows={visibleRestRows}
              canManage={canManage}
              onOpen={openProject}
              onListSpots={openListSpots}
              onRename={openRename}
              onDelete={openDelete}
            />
            {hasMore && (
              <div className="mt-3 flex justify-center">
                <Button variant="outline" onClick={showMore}>
                  Show 25 more
                </Button>
              </div>
            )}
          </>
        )}
      </div>
      {dialogs}
    </div>
  );
};

export default ProjectsList;
