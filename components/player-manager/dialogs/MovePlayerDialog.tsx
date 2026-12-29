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
import {
  FormSelectField,
  SelectOption,
} from "@/components/common/fields/FormSelectField";
import { MovePlayerTarget } from "./type";
import { useMovePlayerDialogWizard } from "./useMovePlayerDialogWizard";

type MovePlayerDialogProps = {
  target: MovePlayerTarget;
  agentOptions: SelectOption[];
  onClose: () => void;
};

export const MovePlayerDialog = ({
  target,
  agentOptions,
  onClose,
}: MovePlayerDialogProps) => {
  const { form, handleSubmit, isSubmitting } = useMovePlayerDialogWizard({
    playerId: target?.playerId,
    playerName: target?.playerName,
    agentOptions,
    onSuccess: onClose,
  });

  if (!target) return null;

  const options = agentOptions.filter(
    (option) => option.value !== String(target.currentAgentId),
  );

  return (
    <Dialog open onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="w-[420px] max-w-[calc(100vw-2rem)]">
        <Form {...form}>
          <form onSubmit={handleSubmit}>
            <DialogHeader>
              <DialogTitle>Move {target.playerName} to another agent</DialogTitle>
            </DialogHeader>

            <div className="flex flex-col gap-4 py-4">
              <FormSelectField
                control={form.control}
                name="agentId"
                label="New agent"
                placeholder="Choose an agent"
                options={options}
                isSearchable
                required
              />
              <FormDateField
                control={form.control}
                name="startDate"
                label="Start date"
                required
              />
            </div>

            <DialogFooter>
              <Button type="button" variant="outline" onClick={onClose}>
                Cancel
              </Button>
              <Button type="submit" isLoading={isSubmitting}>
                Move player
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
};
