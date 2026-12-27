"use client";

import { useMemo, useState } from "react";
import { toast } from "sonner";
import {
  useConfirmPlayerImport,
  useCreatePlayerImportMergePreview,
  useGetPlayerImportFiles,
  useGetPlayerImportPreview,
} from "@/app/api/react-query/player-import";
import {
  PlayerImportMergeField,
  PlayerImportSelection,
} from "@/app/api/type/player-import";
import { getErrorMessage } from "@/lib/api-client";
import { ImportPreviewTabId, ImportStepId } from "./type";

type ToggleFieldArgs = {
  row: number;
  field: PlayerImportMergeField;
};

const toggleInSet = <T,>(set: Set<T>, value: T): Set<T> => {
  const next = new Set(set);
  if (next.has(value)) next.delete(value);
  else next.add(value);
  return next;
};

const toggleFieldInMap = (
  map: Map<number, Set<PlayerImportMergeField>>,
  { row, field }: ToggleFieldArgs,
): Map<number, Set<PlayerImportMergeField>> => {
  const next = new Map(map);
  const fields = toggleInSet(next.get(row) ?? new Set<PlayerImportMergeField>(), field);
  next.set(row, fields);
  return next;
};

type UseImportPlayersWizardArgs = {
  orgId: string;
  onClose: () => void;
};

export const useImportPlayersWizard = ({
  orgId,
  onClose,
}: UseImportPlayersWizardArgs) => {
  const [step, setStep] = useState<ImportStepId>("file");
  const [selectedFileName, setSelectedFileName] = useState("");
  const [previewTab, setPreviewTab] = useState<ImportPreviewTabId>("new");
  const [topError, setTopError] = useState("");

  const [newDeselected, setNewDeselected] = useState<Set<number>>(new Set());
  const [exactDeselected, setExactDeselected] = useState<Set<number>>(new Set());
  const [exactFields, setExactFields] = useState<
    Map<number, Set<PlayerImportMergeField>>
  >(new Map());
  const [potentialSelected, setPotentialSelected] = useState<Set<number>>(
    new Set(),
  );
  const [potentialCandidate, setPotentialCandidate] = useState<
    Map<number, number>
  >(new Map());
  const [potentialFields, setPotentialFields] = useState<
    Map<number, Set<PlayerImportMergeField>>
  >(new Map());

  const filesQuery = useGetPlayerImportFiles();
  const previewQuery = useGetPlayerImportPreview(
    orgId,
    selectedFileName,
    step !== "file",
  );
  const mergePreviewMutation = useCreatePlayerImportMergePreview(
    orgId,
    selectedFileName,
  );
  const confirmMutation = useConfirmPlayerImport(orgId, selectedFileName);

  const preview = previewQuery.data ?? null;

  const isNewSelected = (row: number) => !newDeselected.has(row);
  const isExactSelected = (row: number) => !exactDeselected.has(row);
  const isPotentialSelected = (row: number) => potentialSelected.has(row);

  const toggleNewRow = (row: number) =>
    setNewDeselected((prev) => toggleInSet(prev, row));
  const toggleAllNew = (rows: number[], select: boolean) =>
    setNewDeselected(select ? new Set() : new Set(rows));

  const toggleExactRow = (row: number) =>
    setExactDeselected((prev) => toggleInSet(prev, row));
  const toggleAllExact = (rows: number[], select: boolean) =>
    setExactDeselected(select ? new Set() : new Set(rows));
  const toggleExactField = (row: number, field: PlayerImportMergeField) =>
    setExactFields((prev) => toggleFieldInMap(prev, { row, field }));

  const togglePotentialRow = (row: number) =>
    setPotentialSelected((prev) => toggleInSet(prev, row));
  const setPotentialCandidateIndex = (row: number, index: number) =>
    setPotentialCandidate((prev) => new Map(prev).set(row, index));
  const togglePotentialField = (row: number, field: PlayerImportMergeField) =>
    setPotentialFields((prev) => toggleFieldInMap(prev, { row, field }));

  const selections: PlayerImportSelection[] = useMemo(() => {
    if (!preview) return [];

    const newSelections: PlayerImportSelection[] = preview.newPlayers
      .filter((p) => isNewSelected(p.row))
      .map((p) => ({ row: p.row, playerId: null, mergeFields: [] }));

    const exactSelections: PlayerImportSelection[] = preview.exactMatches
      .filter((p) => isExactSelected(p.row))
      .map((p) => ({
        row: p.row,
        playerId: p.match.playerId,
        mergeFields: Array.from(exactFields.get(p.row) ?? []),
      }));

    const potentialSelections: PlayerImportSelection[] = preview.potentialMatches
      .filter((p) => isPotentialSelected(p.row))
      .map((p): PlayerImportSelection | null => {
        const candidate = p.matches[potentialCandidate.get(p.row) ?? 0];
        if (!candidate) return null;
        return {
          row: p.row,
          playerId: candidate.playerId,
          mergeFields: Array.from(potentialFields.get(p.row) ?? []),
        };
      })
      .filter((item): item is PlayerImportSelection => !!item);

    return [...newSelections, ...exactSelections, ...potentialSelections];
  }, [preview, newDeselected, exactDeselected, exactFields, potentialSelected, potentialCandidate, potentialFields]);

  const handleSelectFile = (fileName: string) => {
    setSelectedFileName(fileName);
    setStep("preview");
  };

  const handleContinueFromPreview = () => {
    setTopError("");
    mergePreviewMutation.mutate(selections, {
      onSuccess: () => setStep("confirm"),
      onError: (error) =>
        setTopError(getErrorMessage(error, "Could not preview this import.")),
    });
  };

  const handleBackToPreview = () => setStep("preview");
  const handleBackToFile = () => setStep("file");

  const handleConfirm = () => {
    setTopError("");
    confirmMutation.mutate(selections, {
      onSuccess: (result) => {
        toast.success(
          `${result.added} player${result.added === 1 ? "" : "s"} added. ${result.updated} player${result.updated === 1 ? "" : "s"} updated.`,
        );
        onClose();
      },
      onError: (error) =>
        setTopError(getErrorMessage(error, "Could not complete this import.")),
    });
  };

  return {
    step,
    setStep,
    previewTab,
    setPreviewTab,
    topError,
    files: filesQuery.data ?? [],
    isFilesLoading: filesQuery.isLoading,
    isFilesError: filesQuery.isError,
    refetchFiles: filesQuery.refetch,
    selectedFileName,
    handleSelectFile,
    preview,
    isPreviewLoading: previewQuery.isLoading,
    isPreviewError: previewQuery.isError,
    refetchPreview: previewQuery.refetch,
    isNewSelected,
    toggleNewRow,
    toggleAllNew,
    isExactSelected,
    toggleExactRow,
    toggleAllExact,
    exactFields,
    toggleExactField,
    isPotentialSelected,
    togglePotentialRow,
    potentialCandidate,
    setPotentialCandidateIndex,
    potentialFields,
    togglePotentialField,
    selections,
    handleContinueFromPreview,
    isMergePreviewLoading: mergePreviewMutation.isPending,
    mergePreviewRows: mergePreviewMutation.data ?? [],
    handleBackToPreview,
    handleBackToFile,
    handleConfirm,
    isConfirming: confirmMutation.isPending,
  };
};
