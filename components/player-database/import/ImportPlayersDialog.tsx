"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { ChooseFileStep } from "./ChooseFileStep";
import { ConfirmStep } from "./ConfirmStep";
import { PreviewStep } from "./PreviewStep";
import { useImportPlayersWizard } from "./useImportPlayersWizard";

type ImportPlayersDialogProps = {
  orgId: string;
  onClose: () => void;
};

export const ImportPlayersDialog = ({
  orgId,
  onClose,
}: ImportPlayersDialogProps) => {
  const {
    step,
    topError,
    files,
    isFilesLoading,
    isFilesError,
    refetchFiles,
    handleSelectFile,
    preview,
    isPreviewLoading,
    isPreviewError,
    refetchPreview,
    previewTab,
    setPreviewTab,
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
    isMergePreviewLoading,
    mergePreviewRows,
    handleBackToPreview,
    handleBackToFile,
    handleConfirm,
    isConfirming,
  } = useImportPlayersWizard({ orgId, onClose });

  return (
    <Dialog open onOpenChange={(next) => !next && onClose()}>
      <DialogContent className="flex max-h-[85vh] w-[720px] max-w-[calc(100vw-2rem)] flex-col overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Import players from a file</DialogTitle>
        </DialogHeader>

        {topError && (
          <p className="rounded-md bg-destructive/10 px-3 py-2 text-[12.5px] font-medium text-destructive">
            {topError}
          </p>
        )}

        {step === "file" && (
          <ChooseFileStep
            files={files}
            isLoading={isFilesLoading}
            isError={isFilesError}
            onRetry={refetchFiles}
            onSelectFile={handleSelectFile}
          />
        )}

        {step === "preview" && (
          <PreviewStep
            preview={preview}
            isLoading={isPreviewLoading}
            isError={isPreviewError}
            onRetry={refetchPreview}
            previewTab={previewTab}
            setPreviewTab={setPreviewTab}
            isNewSelected={isNewSelected}
            toggleNewRow={toggleNewRow}
            toggleAllNew={toggleAllNew}
            isExactSelected={isExactSelected}
            toggleExactRow={toggleExactRow}
            toggleAllExact={toggleAllExact}
            exactFields={exactFields}
            toggleExactField={toggleExactField}
            isPotentialSelected={isPotentialSelected}
            togglePotentialRow={togglePotentialRow}
            potentialCandidate={potentialCandidate}
            setPotentialCandidateIndex={setPotentialCandidateIndex}
            potentialFields={potentialFields}
            togglePotentialField={togglePotentialField}
            selectedCount={selections.length}
            onBack={handleBackToFile}
            onContinue={handleContinueFromPreview}
            isContinuing={isMergePreviewLoading}
          />
        )}

        {step === "confirm" && (
          <ConfirmStep
            rows={mergePreviewRows}
            onBack={handleBackToPreview}
            onConfirm={handleConfirm}
            isConfirming={isConfirming}
          />
        )}
      </DialogContent>
    </Dialog>
  );
};
