"use client";

import { PlayerEligibilityRowType } from "@/app/api/type/player-profile";
import { useGetTeams } from "@/app/api/react-query/common";
import { FormSelectField } from "@/components/common/fields/FormSelectField";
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
import { useEligibilityFormDialogWizard } from "./useEligibilityFormDialogWizard";

type EligibilityFormDialogProps = {
  orgId: string;
  playerId: string;
  open: boolean;
  onClose: () => void;
  row: PlayerEligibilityRowType | null;
};

export const EligibilityFormDialog = ({
  orgId,
  playerId,
  open,
  onClose,
  row,
}: EligibilityFormDialogProps) => {
  const { data: teams = [] } = useGetTeams();
  const { form, handleSubmit, handleCancel, isSubmitting } =
    useEligibilityFormDialogWizard({ orgId, playerId, open, onClose, row });

  const teamOptions = teams.map((team) => ({
    label: team.teamNames,
    value: team.id,
  }));

  return (
    <Dialog open={open} onOpenChange={(next) => !next && handleCancel()}>
      <DialogContent className="w-[420px] max-w-[calc(100vw-2rem)]">
        <DialogHeader>
          <DialogTitle>{row ? "Edit eligibility" : "Add eligibility"}</DialogTitle>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={handleSubmit} className="flex flex-col gap-3.5 py-2">
            <FormTextField
              control={form.control}
              name="eligibilityType"
              label="Type"
              required
            />
            <FormTextField
              control={form.control}
              name="season"
              label="Season"
              required
            />
            <FormSelectField
              control={form.control}
              name="teamId"
              label="Club"
              options={teamOptions}
              placeholder="Select a club"
            />
            <FormTextField
              control={form.control}
              name="eligibilityStatus"
              label="Status"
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
