"use client";

import { CustomTab } from "@/components/common/CustomTab";
import { ErrorState } from "@/components/common/ErrorState";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Form } from "@/components/ui/form";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent } from "@/components/ui/tabs";
import { ComingSoonTab } from "./ComingSoonTab";
import { DetailsTab } from "./DetailsTab";
import { PlayerDatabaseAddEditTabId } from "./type";
import { useAddEditPlayerWizard } from "./useAddEditPlayerWizard";

const TAB_OPTIONS = [
  { label: "Details", value: "details" },
  { label: "Contracts", value: "contracts" },
  { label: "Eligibility", value: "eligibility" },
  { label: "Agent", value: "agent" },
  { label: "Awards", value: "awards" },
];

type AddEditPlayerDialogProps = {
  orgId: string;
  playerId: string | null;
  onClose: () => void;
};

export const AddEditPlayerDialog = ({
  orgId,
  playerId,
  onClose,
}: AddEditPlayerDialogProps) => {
  const {
    isEdit,
    displayName,
    canChangePlayers,
    activeTab,
    setActiveTab,
    form,
    handleSubmit,
    handleCancel,
    topError,
    isLoadingDetails,
    loadFailed,
    refetchDetails,
    options,
    isSaving,
  } = useAddEditPlayerWizard({ orgId, playerId, onClose });

  const title = isEdit ? `Update ${displayName}` : "Add player";
  const tabOptions = TAB_OPTIONS.map((tab) => ({
    ...tab,
    toHide: tab.value !== "details" && !isEdit,
  }));

  return (
    <Dialog open onOpenChange={(next) => !next && handleCancel()}>
      <DialogContent className="flex max-h-[85vh] w-[820px] max-w-[calc(100vw-2rem)] flex-col">
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
        </DialogHeader>

        {isLoadingDetails && (
          <div className="flex flex-col gap-3">
            <Skeleton className="h-9 w-full" />
            <Skeleton className="h-9 w-full" />
            <Skeleton className="h-9 w-full" />
          </div>
        )}

        {loadFailed && (
          <ErrorState message="Player not found." onRetry={refetchDetails} />
        )}

        {!isLoadingDetails && !loadFailed && options && (
          <>
            {topError && (
              <p className="rounded-md bg-destructive/10 px-3 py-2 text-[12.5px] font-medium text-destructive">
                {topError}
              </p>
            )}

            <Tabs
              value={activeTab}
              onValueChange={(value) =>
                setActiveTab(value as PlayerDatabaseAddEditTabId)
              }
              className="min-h-0 flex-1"
            >
              <CustomTab tabOption={tabOptions} className="mb-3" />

              <div className="max-h-[55vh] overflow-y-auto pr-1">
                <TabsContent value="details">
                  <Form {...form}>
                    <form
                      id="add-edit-player-form"
                      onSubmit={handleSubmit}
                      className="flex flex-col gap-4"
                    >
                      <DetailsTab
                        form={form}
                        options={options}
                        disabled={!canChangePlayers}
                      />
                    </form>
                  </Form>
                </TabsContent>

                <TabsContent value="contracts">
                  <ComingSoonTab label="Contracts" />
                </TabsContent>
                <TabsContent value="eligibility">
                  <ComingSoonTab label="Eligibility" />
                </TabsContent>
                <TabsContent value="agent">
                  <ComingSoonTab label="Agent" />
                </TabsContent>
                <TabsContent value="awards">
                  <ComingSoonTab label="Awards" />
                </TabsContent>
              </div>
            </Tabs>
          </>
        )}

        {canChangePlayers && activeTab === "details" && (
          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={handleCancel}
              disabled={isSaving}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              form="add-edit-player-form"
              isLoading={isSaving}
            >
              {isEdit ? "Save changes" : "Add player"}
            </Button>
          </DialogFooter>
        )}
      </DialogContent>
    </Dialog>
  );
};
