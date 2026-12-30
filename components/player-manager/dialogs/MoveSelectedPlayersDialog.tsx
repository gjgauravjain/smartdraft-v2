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
import { MoveSelectedPlayersTarget } from "./type";
import { useMoveSelectedPlayersDialogWizard } from "./useMoveSelectedPlayersDialogWizard";

type MoveSelectedPlayersDialogProps = {
  target: MoveSelectedPlayersTarget;
  agentOptions: SelectOption[];
  onClose: () => void;
};

export const MoveSelectedPlayersDialog = ({
  target,
  agentOptions,
  onClose,
}: MoveSelectedPlayersDialogProps) => {
  const { form, handleSubmit, isSubmitting } =
    useMoveSelectedPlayersDialogWizard({
      target,
      agentOptions,
      onSuccess: onClose,
    });

  if (!target) return null;

  const count = target.players.length;
  const options = agentOptions.filter(
    (option) => option.value !== String(target.agentId),
  );

  return (
    <Dialog open onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="w-[460px] max-w-[calc(100vw-2rem)]">
        <Form {...form}>
          <form onSubmit={handleSubmit}>
            <DialogHeader>
              <DialogTitle>
                Move {count} player{count === 1 ? "" : "s"} to another agent
              </DialogTitle>
            </DialogHeader>

            <div className="flex flex-col gap-4 py-4">
              <div>
                <span className="mb-1.5 block text-[11.5px] font-bold uppercase tracking-wide text-foreground">
                  Players
                </span>
                <ul className="max-h-[160px] overflow-auto rounded-md border border-border bg-muted px-3 py-2 text-[12.5px] text-foreground">
                  {target.players.map((player) => (
                    <li key={player.allocationId}>{player.playerName}</li>
                  ))}
                </ul>
              </div>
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
                Move players
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
};
