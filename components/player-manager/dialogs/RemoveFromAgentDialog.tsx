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
              <DialogTitle>Remove {target.playerName} from agent</DialogTitle>
            </DialogHeader>

            <div className="flex flex-col gap-4 py-4">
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
              <Button type="submit" isLoading={isSubmitting}>
                Remove from agent
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
};
