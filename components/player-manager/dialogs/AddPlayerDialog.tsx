"use client";

import { UseFormReturn } from "react-hook-form";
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
import { PreviousAgentAction } from "@/app/api/type/player-manager";
import { AddPlayerDialogMode, AddPlayerDialogTarget, AskState } from "./type";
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

const getTitle = (mode: AddPlayerDialogMode, target: AddPlayerDialogTarget) => {
  if (mode === "addPlayerToAgent") return `Add player to ${target.agentName}`;
  return `Add agent for ${target.playerName}`;
};

const getSubmitLabel = (mode: AddPlayerDialogMode) => {
  if (mode === "addPlayerToAgent") return "Add player";
  return "Add agent";
};

const getBackLabel = (mode: AddPlayerDialogMode) => {
  if (mode === "addPlayerToAgent") return "Change the player";
  return "Change the agent";
};

const getAskedPlayerName = (
  mode: AddPlayerDialogMode,
  target: AddPlayerDialogTarget,
  form: UseFormReturn<{ playerName: string }>,
) => {
  if (mode === "addPlayerToAgent") return form.getValues("playerName");
  return target.playerName ?? "";
};

type FormFieldsProps = {
  mode: AddPlayerDialogMode;
  target: AddPlayerDialogTarget;
  ask: AskState | null;
  form: UseFormReturn<any>;
  agentOptions: SelectOption[];
  pickAskOption: (action: PreviousAgentAction) => void;
};

const FormFields = ({
  mode,
  target,
  ask,
  form,
  agentOptions,
  pickAskOption,
}: FormFieldsProps) => {
  if (ask) {
    return (
      <>
        <ReadOnlyField
          label="Player"
          value={getAskedPlayerName(mode, target, form)}
        />
        <PreviousAgentQuestion
          heading={ask.heading}
          options={ask.options}
          pick={ask.pick}
          onPick={pickAskOption}
        />
      </>
    );
  }

  if (mode === "addPlayerToAgent") {
    return (
      <>
        <PlayerSearchField control={form.control} label="Player" required />
        <ReadOnlyField label="Agent" value={target.agentName ?? ""} />
        <FormDateField
          control={form.control}
          name="startDate"
          label="Start date"
          required
        />
      </>
    );
  }

  return (
    <>
      <ReadOnlyField label="Player" value={target.playerName ?? ""} />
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
  );
};

type CancelOrBackButtonProps = {
  ask: AskState | null;
  backLabel: string;
  onGoBack: () => void;
  onClose: () => void;
};

const CancelOrBackButton = ({
  ask,
  backLabel,
  onGoBack,
  onClose,
}: CancelOrBackButtonProps) => {
  if (ask) {
    return (
      <Button type="button" variant="outline" onClick={onGoBack}>
        {backLabel}
      </Button>
    );
  }

  return (
    <Button type="button" variant="outline" onClick={onClose}>
      Cancel
    </Button>
  );
};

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

  return (
    <Dialog open onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="w-[460px] max-w-[calc(100vw-2rem)]">
        <Form {...form}>
          <form onSubmit={handleSubmit}>
            <DialogHeader>
              <DialogTitle>{getTitle(mode, target)}</DialogTitle>
            </DialogHeader>

            <div className="flex flex-col gap-4 py-4">
              <FormFields
                mode={mode}
                target={target}
                ask={ask}
                form={form}
                agentOptions={agentOptions}
                pickAskOption={pickAskOption}
              />
            </div>

            <DialogFooter>
              <CancelOrBackButton
                ask={ask}
                backLabel={getBackLabel(mode)}
                onGoBack={goBackToForm}
                onClose={onClose}
              />
              <Button
                type="submit"
                isLoading={isSubmitting}
                disabled={!!ask && !ask.pick}
              >
                {getSubmitLabel(mode)}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
};
