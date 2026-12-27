import { useCallback, useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import {
  useFetchRosterSpots,
  useUpdateRosterSpots,
} from "@/app/api/react-query/roster-spots";
import { useGetTeams } from "@/app/api/react-query/common";
import { ListSpotsGridData, RosterSpotApi } from "@/app/api/type/roster-spots";
import { ListSpotLimits, ProjectSummaryRow } from "@/app/api/type/projects";
import {
  getChangedRosterSpots,
  transformFlatSpotsToGrid,
  transformGridToFlatSpots,
} from "@/app/api/util/roster-spots";
import { promptSaveToCsv } from "@/components/transactions/upload-csv/prompt";
import { getErrorMessage } from "@/lib/api-client";

export const useListSpotsDialog = ({
  project,
  limits,
  onClose,
}: {
  project: ProjectSummaryRow | null;
  limits: ListSpotLimits;
  onClose: () => void;
}) => {
  const projectId = Number(project?.id ?? 0);
  const isOpen = !!project;

  const { data: initialSpots = [], isLoading: spotsLoading } =
    useFetchRosterSpots({ projectId, enabled: isOpen });
  const { data: teams = [] } = useGetTeams();
  const updateRosterSpots = useUpdateRosterSpots();

  const [grid, setGrid] = useState<ListSpotsGridData>({ years: [], rows: [] });
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (initialSpots.length) {
      setGrid(transformFlatSpotsToGrid(initialSpots));
    }
  }, [initialSpots]);

  useEffect(() => {
    if (isOpen) setError(null);
  }, [isOpen]);

  const teamsById = useMemo(() => {
    const map = new Map<string, (typeof teams)[number]>();
    teams.forEach((team) => map.set(String(team.id), team));
    return map;
  }, [teams]);

  const currentSpots = useMemo(() => transformGridToFlatSpots(grid), [grid]);

  const changedSpots = useMemo(
    () => getChangedRosterSpots(initialSpots, currentSpots) as RosterSpotApi[],
    [initialSpots, currentSpots],
  );

  const handleSpotChange = useCallback(
    (teamId: number, year: number, value: number) => {
      setGrid((prev) => ({
        ...prev,
        rows: prev.rows.map((row) =>
          row.teamId === teamId
            ? { ...row, spotsByYear: { ...row.spotsByYear, [year]: value } }
            : row,
        ),
      }));
    },
    [],
  );

  const handleClose = () => {
    if (initialSpots.length) {
      setGrid(transformFlatSpotsToGrid(initialSpots));
    }
    setError(null);
    onClose();
  };

  const handleSave = async () => {
    if (!projectId || !changedSpots.length) return;
    setError(null);

    try {
      await updateRosterSpots.mutateAsync({ projectId, spots: changedSpots });
      toast.success("List spots saved");
      promptSaveToCsv({
        transactionType: "Update Roster Spots",
        payload: currentSpots,
      });
      handleClose();
    } catch (saveError) {
      setError(getErrorMessage(saveError, "Failed to save list spots"));
    }
  };

  return {
    grid,
    teamsById,
    spotsLoading,
    isSaving: updateRosterSpots.isPending,
    canSave: changedSpots.length > 0,
    hasChanges: changedSpots.length > 0,
    error,
    limits,
    handleSpotChange,
    handleClose,
    handleSave,
  };
};
