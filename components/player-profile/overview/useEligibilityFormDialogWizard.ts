import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { toast } from "sonner";
import { PlayerEligibilityRowType } from "@/app/api/type/player-profile";
import {
  useCreateEligibility,
  useUpdateEligibility,
} from "@/app/api/react-query/player-profile";
import { eligibilitySchema, EligibilitySchema } from "./util";

type UseEligibilityFormDialogWizardArgs = {
  orgId: string;
  playerId: string;
  open: boolean;
  onClose: () => void;
  row: PlayerEligibilityRowType | null;
};

export const useEligibilityFormDialogWizard = ({
  orgId,
  playerId,
  open,
  onClose,
  row,
}: UseEligibilityFormDialogWizardArgs) => {
  const createEligibility = useCreateEligibility(orgId, playerId);
  const updateEligibility = useUpdateEligibility(orgId, playerId);

  const form = useForm<EligibilitySchema>({
    resolver: yupResolver(eligibilitySchema),
    defaultValues: toFormValues(row),
  });

  useEffect(() => {
    if (!open) return;
    form.reset(toFormValues(row));
  }, [open, row]);

  const handleSubmit = (values: EligibilitySchema) => {
    const payload = {
      eligibilityType: values.eligibilityType,
      season: values.season,
      teamId: values.teamId || null,
      eligibilityStatus: values.eligibilityStatus,
    };

    const mutation = row
      ? updateEligibility.mutateAsync({ id: row.id, ...payload })
      : createEligibility.mutateAsync(payload);

    mutation
      .then(() => {
        toast.success(row ? "Eligibility updated" : "Eligibility added");
        onClose();
      })
      .catch((error) => {
        const message =
          (error as { response?: { data?: { detail?: string } } })?.response
            ?.data?.detail ?? "Could not save this eligibility.";
        toast.error(message);
      });
  };

  const handleCancel = () => {
    form.reset(toFormValues(row));
    onClose();
  };

  return {
    form,
    handleSubmit: form.handleSubmit(handleSubmit),
    handleCancel,
    isSubmitting: createEligibility.isPending || updateEligibility.isPending,
  };
};

const toFormValues = (row: PlayerEligibilityRowType | null): EligibilitySchema => {
  return {
    eligibilityType: row?.eligibilityType ?? "",
    season: row?.season ?? "",
    teamId: row?.teamId ?? "",
    eligibilityStatus: row?.eligibilityStatus ?? "",
  };
};
