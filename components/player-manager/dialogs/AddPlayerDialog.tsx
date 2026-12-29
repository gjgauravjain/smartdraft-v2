"use client";

import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Form } from "@/components/ui/form";
import { Button } from "@/components/ui/button";
import { FormDateField } from "@/components/common/fields/FormDateField";
import { FormSelectField } from "@/components/common/fields/FormSelectField";
import { SelectOption } from "@/components/common/fields/FormSelectField";
import { AddPlayerDialogTarget } from "./type";
import { PlayerSearchField } from "./PlayerSearchField";
import { PreviousAgentQuestion } from "./PreviousAgentQuestion";
import { useAddPlayerDialogWizard } from "./useAddPlayerDialogWizard";

type AddPlayerDialogProps = {
  target: AddPlayerDialogTarget | null;
  agentOptions: SelectOption[];
  onClose: () => void;
};

const ReadOnlyField = ({ label, value }: { label: string; value: string }) => (
  <div>
    <span className="mb-1.5 block text-[11.5px] font-bold uppercase tracking-wide text-foreground">
      {label}
    </span>
    <div className="flex h-9 items-center rounded-md border border-border bg-muted px-3 text-[13px] text-foreground">
      {value}
    </div>
  </div>
);

export const AddPlayerDialog = ({
  target,
  agentOptions,
  onClose,
}: AddPlayerDialogProps) => {
  const mode = target?.mode ?? "addPlayerToAgent";

  const { form, ask, pickAskOption, goBackToForm, handleSubmit, isSubmitting } =
    useAddPlayerDialogWizard({
      mode,
      agentId: target?.agentId,
      agentName: target?.agentName,
      playerId: target?.playerId,
      playerName: target?.playerName,
      agentOptions,
      onSuccess: onClose,
    });

  if (!target) return null;

  const title =
    mode === "addPlayerToAgent"
      ? `Add player to ${target.agentName}`
      : `Add agent for ${target.playerName}`;

  const submitLabel = mode === "addPlayerToAgent" ? "Add player" : "Add agent";
  const backLabel =
    mode === "addPlayerToAgent" ? "Change the player" : "Change the agent";

  return (
    <Dialog open onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="w-[460px] max-w-[calc(100vw-2rem)]">
        <Form {...form}>
          <form onSubmit={handleSubmit}>
            <DialogHeader>
              <DialogTitle>{title}</DialogTitle>
            </DialogHeader>

            <div className="flex flex-col gap-4 py-4">
              {ask ? (
                <>
                  <ReadOnlyField
                    label="Player"
                    value={
                      mode === "addPlayerToAgent"
                        ? form.getValues("playerName")
                        : (target.playerName ?? "")
                    }
                  />
                  <PreviousAgentQuestion
                    heading={ask.heading}
                    options={ask.options}
                    pick={ask.pick}
                    onPick={pickAskOption}
                  />
                </>
              ) : mode === "addPlayerToAgent" ? (
                <>
                  <PlayerSearchField
                    control={form.control}
                    label="Player"
                    required
                  />
                  <ReadOnlyField label="Agent" value={target.agentName ?? ""} />
                  <FormDateField
                    control={form.control}
                    name="startDate"
                    label="Start date"
                    required
                  />
                </>
              ) : (
                <>
                  <ReadOnlyField
                    label="Player"
                    value={target.playerName ?? ""}
                  />
                  <FormSelectField
                    control={form.control}
                    name="agentId"
                    label="Agent"
                    placeholder="Choose an agent"
                    options={agentOptions}
                    isSearchable
                    required
                  />
                  <FormDateField
                    control={form.control}
                    name="startDate"
                    label="Start date"
                    required
                  />
                </>
              )}
            </div>

            <DialogFooter>
              {ask ? (
                <Button type="button" variant="outline" onClick={goBackToForm}>
                  {backLabel}
                </Button>
              ) : (
                <Button type="button" variant="outline" onClick={onClose}>
                  Cancel
                </Button>
              )}
              <Button
                type="submit"
                isLoading={isSubmitting}
                disabled={!!ask && !ask.pick}
              >
                {submitLabel}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
};
