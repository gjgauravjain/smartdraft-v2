"use client";

import { PlayerProfileType } from "@/app/api/type/player-profile";
import { FormDateField } from "@/components/common/fields/FormDateField";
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
import { useEditPlayerDialogWizard } from "./useEditPlayerDialogWizard";

type EditPlayerDialogProps = {
  orgId: string;
  playerId: string;
  open: boolean;
  onClose: () => void;
  profile: PlayerProfileType;
};

export const EditPlayerDialog = ({
  orgId,
  playerId,
  open,
  onClose,
  profile,
}: EditPlayerDialogProps) => {
  const { form, handleSubmit, handleCancel, isSubmitting } =
    useEditPlayerDialogWizard({ orgId, playerId, open, onClose, profile });

  return (
    <Dialog open={open} onOpenChange={(next) => !next && handleCancel()}>
      <DialogContent className="w-[520px] max-w-[calc(100vw-2rem)]">
        <DialogHeader>
          <DialogTitle>Edit player</DialogTitle>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div className="grid max-h-[60vh] grid-cols-2 gap-3 overflow-y-auto py-2">
              <FormTextField
                control={form.control}
                name="firstName"
                label="First name"
                required
              />
              <FormTextField
                control={form.control}
                name="preferredFirstName"
                label="Preferred first name"
              />
              <FormTextField
                control={form.control}
                name="lastName"
                label="Last name"
                required
              />
              <FormTextField
                control={form.control}
                name="preferredLastName"
                label="Preferred last name"
              />
              <FormDateField
                control={form.control}
                name="dateOfBirth"
                label="Date of birth"
              />
              <FormTextField control={form.control} name="height" label="Height" />
              <FormTextField
                control={form.control}
                name="position"
                label="Position"
              />
              <FormTextField
                control={form.control}
                name="secondaryPosition"
                label="Secondary position"
              />
              <FormTextField control={form.control} name="state" label="State" />
              <FormTextField
                control={form.control}
                name="preferredFoot"
                label="Preferred foot"
              />
              <FormTextField
                control={form.control}
                name="juniorTeam"
                label="Junior team"
              />
              <FormTextField
                control={form.control}
                name="externalId"
                label="External ID"
              />
            </div>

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
