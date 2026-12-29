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
import { RemoveFromAgentTarget } from "./type";
import { useRemoveFromAgentDialogWizard } from "./useRemoveFromAgentDialogWizard";

type RemoveFromAgentDialogProps = {
  target: RemoveFromAgentTarget;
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

export const RemoveFromAgentDialog = ({
  target,
  onClose,
}: RemoveFromAgentDialogProps) => {
  const { form, handleSubmit, isSubmitting } = useRemoveFromAgentDialogWizard({
    target,
    onSuccess: onClose,
  });

  if (!target) return null;

  return (
    <Dialog open onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="w-[380px] max-w-[calc(100vw-2rem)]">
        <Form {...form}>
          <form onSubmit={handleSubmit}>
            <DialogHeader>
              <DialogTitle>Remove from agent</DialogTitle>
            </DialogHeader>

            <div className="flex flex-col gap-4 py-4">
              <ReadOnlyField label="Player" value={target.playerName} />
              <ReadOnlyField label="Agent" value={target.agentLabel} />
              <FormDateField
                control={form.control}
                name="endDate"
                label="End date"
                required
              />
            </div>

            <DialogFooter>
              <Button type="button" variant="outline" onClick={onClose}>
                Cancel
              </Button>
              <Button
                type="submit"
                variant="destructive"
                isLoading={isSubmitting}
              >
                Remove from agent
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
};
