"use client";

import { PlayerContractType } from "@/app/api/type/player-profile";
import { useGetTeams } from "@/app/api/react-query/common";
import {
  useGetContractEndReasons,
  useGetContractTypeOptions,
} from "@/app/api/react-query/player-profile";
import { FormDateField } from "@/components/common/fields/FormDateField";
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
import { useContractFormDialogWizard } from "./useContractFormDialogWizard";

type ContractFormDialogProps = {
  orgId: string;
  playerId: string;
  open: boolean;
  onClose: () => void;
  contract: PlayerContractType | null;
};

export const ContractFormDialog = ({
  orgId,
  playerId,
  open,
  onClose,
  contract,
}: ContractFormDialogProps) => {
  const { data: teams = [] } = useGetTeams();
  const { data: contractTypeOptions = {} } = useGetContractTypeOptions(open);
  const { data: endReasons = [] } = useGetContractEndReasons(open);
  const { form, handleSubmit, handleCancel, isSubmitting } =
    useContractFormDialogWizard({ orgId, playerId, open, onClose, contract });

  const teamOptions = teams.map((team) => ({
    label: team.teamNames,
    value: team.id,
  }));
  const contractTypeSelectOptions = Object.entries(contractTypeOptions).map(
    ([code, label]) => ({ label, value: code }),
  );
  const endReasonOptions = endReasons.map((reason) => ({
    label: reason.label,
    value: reason.code,
  }));

  return (
    <Dialog open={open} onOpenChange={(next) => !next && handleCancel()}>
      <DialogContent className="w-[480px] max-w-[calc(100vw-2rem)]">
        <DialogHeader>
          <DialogTitle>{contract ? "Edit contract" : "Add contract"}</DialogTitle>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={handleSubmit} className="flex flex-col gap-3.5 py-2">
            {!contract && (
              <FormSelectField
                control={form.control}
                name="team"
                label="Club"
                options={teamOptions}
                placeholder="Select a club"
                required
              />
            )}

            <div className="grid grid-cols-2 gap-3">
              <FormTextField
                control={form.control}
                name="startSeason"
                label="Start season"
              />
              <FormTextField
                control={form.control}
                name="endSeason"
                label="End season"
              />
            </div>

            <FormSelectField
              control={form.control}
              name="contractType"
              label="Contract type"
              options={contractTypeSelectOptions}
              placeholder="Select a contract type"
            />

            <FormDateField
              control={form.control}
              name="signingDate"
              label="Signing date"
              required
            />

            <FormSelectField
              control={form.control}
              name="contractEndReason"
              label="End reason"
              options={endReasonOptions}
              placeholder="Select an end reason"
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
