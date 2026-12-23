"use client";

import { PlayerAccoladeType } from "@/app/api/type/player-profile";
import { FormTextField } from "@/components/common/fields/FormTextfield";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Form } from "@/components/ui/form";
import { useAccoladeFormDialogWizard } from "./useAccoladeFormDialogWizard";

type AccoladeFormDialogProps = {
  orgId: string;
  playerId: string;
  open: boolean;
  onClose: () => void;
  accolade: PlayerAccoladeType | null;
};

export const AccoladeFormDialog = ({
  orgId,
  playerId,
  open,
  onClose,
  accolade,
}: AccoladeFormDialogProps) => {
  const { form, handleSubmit, handleCancel, isSubmitting } =
    useAccoladeFormDialogWizard({ orgId, playerId, open, onClose, accolade });

  return (
    <Dialog open={open} onOpenChange={(next) => !next && handleCancel()}>
      <DialogContent className="w-[420px] max-w-[calc(100vw-2rem)]">
        <DialogHeader>
          <DialogTitle>{accolade ? "Edit award" : "Add award"}</DialogTitle>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={handleSubmit} className="flex flex-col gap-3.5 py-2">
            <FormTextField
              control={form.control}
              name="season"
              label="Season"
              required
            />
            <FormTextField
              control={form.control}
              name="accoladeCategory"
              label="Category"
            />
            <FormTextField
              control={form.control}
              name="accoladeName"
              label="Award"
              required
            />

            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                onClick={handleCancel}
                disabled={isSubmitting}
              >
                Cancel
              </Button>
              <Button type="submit" isLoading={isSubmitting}>
                Save
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
};
