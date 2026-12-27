import { PlayerImportMergeField, PlayerImportPreview } from "@/app/api/type/player-import";
import { CustomTab } from "@/components/common/CustomTab";
import { ErrorState } from "@/components/common/ErrorState";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent } from "@/components/ui/tabs";
import { ExactMatchesGrid } from "./ExactMatchesGrid";
import { NewPlayersGrid } from "./NewPlayersGrid";
import { PotentialMatchesGrid } from "./PotentialMatchesGrid";
import { ImportPreviewTabId } from "./type";

type PreviewStepProps = {
  preview: PlayerImportPreview | null;
  isLoading: boolean;
  isError: boolean;
  onRetry: () => void;
  previewTab: ImportPreviewTabId;
  setPreviewTab: (tab: ImportPreviewTabId) => void;
  isNewSelected: (row: number) => boolean;
  toggleNewRow: (row: number) => void;
  toggleAllNew: (rows: number[], select: boolean) => void;
  isExactSelected: (row: number) => boolean;
  toggleExactRow: (row: number) => void;
  toggleAllExact: (rows: number[], select: boolean) => void;
  exactFields: Map<number, Set<PlayerImportMergeField>>;
  toggleExactField: (row: number, field: PlayerImportMergeField) => void;
  isPotentialSelected: (row: number) => boolean;
  togglePotentialRow: (row: number) => void;
  potentialCandidate: Map<number, number>;
  setPotentialCandidateIndex: (row: number, index: number) => void;
  potentialFields: Map<number, Set<PlayerImportMergeField>>;
  togglePotentialField: (row: number, field: PlayerImportMergeField) => void;
  selectedCount: number;
  onBack: () => void;
  onContinue: () => void;
  isContinuing: boolean;
};

export const PreviewStep = ({
  preview,
  isLoading,
  isError,
  onRetry,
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
  selectedCount,
  onBack,
  onContinue,
  isContinuing,
}: PreviewStepProps) => {
  if (isLoading) {
    return (
      <div className="flex flex-col gap-2">
        <Skeleton className="h-9 w-full" />
        <Skeleton className="h-24 w-full" />
        <Skeleton className="h-24 w-full" />
      </div>
    );
  }

  if (isError || !preview) {
    return (
      <div className="py-10">
        <ErrorState message="This file could not be checked." onRetry={onRetry} />
      </div>
    );
  }

  const tabOptions = [
    { label: `New players (${preview.summary.newPlayers})`, value: "new" },
    { label: `Exact matches (${preview.summary.exactMatches})`, value: "exact" },
    {
      label: `Potential matches (${preview.summary.potentialMatches})`,
      value: "potential",
    },
  ];

  return (
    <div className="flex flex-col gap-4">
      <p className="text-[12.5px] text-muted-foreground">
        {preview.summary.totalRows} rows in this file.
      </p>

      <Tabs
        value={previewTab}
        onValueChange={(value) => setPreviewTab(value as ImportPreviewTabId)}
      >
        <CustomTab tabOption={tabOptions} className="mb-3" />

        <TabsContent value="new">
          <NewPlayersGrid
            rows={preview.newPlayers}
            isSelected={isNewSelected}
            onToggleRow={toggleNewRow}
            onToggleAll={toggleAllNew}
          />
        </TabsContent>
        <TabsContent value="exact">
          <ExactMatchesGrid
            rows={preview.exactMatches}
            isSelected={isExactSelected}
            onToggleRow={toggleExactRow}
            onToggleAll={toggleAllExact}
            checkedFields={exactFields}
            onToggleField={toggleExactField}
          />
        </TabsContent>
        <TabsContent value="potential">
          <PotentialMatchesGrid
            rows={preview.potentialMatches}
            isSelected={isPotentialSelected}
            onToggleRow={togglePotentialRow}
            candidateIndex={potentialCandidate}
            onSelectCandidate={setPotentialCandidateIndex}
            checkedFields={potentialFields}
            onToggleField={togglePotentialField}
          />
        </TabsContent>
      </Tabs>

      <div className="flex items-center justify-between gap-2 border-t border-border pt-4">
        <Button type="button" variant="outline" onClick={onBack}>
          Back
        </Button>
        <Button
          type="button"
          onClick={onContinue}
          disabled={!selectedCount}
          isLoading={isContinuing}
        >
          {selectedCount
            ? `Continue with ${selectedCount} player${selectedCount === 1 ? "" : "s"}`
            : "Nothing to import"}
        </Button>
      </div>
    </div>
  );
};
