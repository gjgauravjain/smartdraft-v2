import { useEffect, useRef } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { toast } from "sonner";
import { PlayerAccoladeType } from "@/app/api/type/player-profile";
import {
  useCreateAccolade,
  useUpdateAccolade,
} from "@/app/api/react-query/player-profile";
import { accoladeSchema, AccoladeSchema } from "./util";

type UseAccoladeFormDialogWizardArgs = {
  orgId: string;
  playerId: string;
  open: boolean;
  onClose: () => void;
  accolade: PlayerAccoladeType | null;
};

export const useAccoladeFormDialogWizard = ({
  orgId,
  playerId,
  open,
  onClose,
  accolade,
}: UseAccoladeFormDialogWizardArgs) => {
  const createAccolade = useCreateAccolade(orgId, playerId);
  const updateAccolade = useUpdateAccolade(orgId, playerId);

  const form = useForm<AccoladeSchema>({
    resolver: yupResolver(accoladeSchema),
    defaultValues: toFormValues(accolade),
  });

  useEffect(() => {
    if (!open) return;
    form.reset(toFormValues(accolade));
  }, [open, accolade]);

  const accoladeCategory = form.watch("accoladeCategory");
  const previousCategory = useRef(accoladeCategory);

  useEffect(() => {
    if (previousCategory.current !== accoladeCategory) {
      form.setValue("accoladeName", "");
    }
    previousCategory.current = accoladeCategory;
  }, [accoladeCategory]);

  const handleSubmit = (values: AccoladeSchema) => {
    const mutation = accolade
      ? updateAccolade.mutateAsync({ id: accolade.id, ...values })
      : createAccolade.mutateAsync(values);

    mutation
      .then(() => {
        toast.success(accolade ? "Award updated" : "Award added");
        onClose();
      })
      .catch((error) => {
        const message =
          (error as { response?: { data?: { detail?: string } } })?.response
            ?.data?.detail ?? "Could not save this award.";
        toast.error(message);
      });
  };

  const handleCancel = () => {
    form.reset(toFormValues(accolade));
    onClose();
  };

  return {
    form,
    handleSubmit: form.handleSubmit(handleSubmit),
    handleCancel,
    isSubmitting: createAccolade.isPending || updateAccolade.isPending,
  };
};

const toFormValues = (accolade: PlayerAccoladeType | null): AccoladeSchema => {
  return {
    season: accolade?.season ?? "",
    accoladeCategory: accolade?.accoladeCategory ?? "",
    accoladeName: accolade?.accoladeName ?? "",
  };
};
