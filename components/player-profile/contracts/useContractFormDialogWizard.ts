import { useEffect, useMemo } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { toast } from "sonner";
import { PlayerContractType } from "@/app/api/type/player-profile";
import {
  useCreateContract,
  useUpdateContract,
} from "@/app/api/react-query/player-profile";
import { ContractSchema, getContractSchema } from "./util";

type UseContractFormDialogWizardArgs = {
  orgId: string;
  playerId: string;
  open: boolean;
  onClose: () => void;
  contract: PlayerContractType | null;
};

export const useContractFormDialogWizard = ({
  orgId,
  playerId,
  open,
  onClose,
  contract,
}: UseContractFormDialogWizardArgs) => {
  const createContract = useCreateContract(orgId, playerId);
  const updateContract = useUpdateContract(orgId, playerId);

  const schema = useMemo(() => getContractSchema(!!contract), [contract]);

  const form = useForm<ContractSchema>({
    resolver: yupResolver(schema),
    defaultValues: toFormValues(contract),
  });

  useEffect(() => {
    if (!open) return;
    form.reset(toFormValues(contract));
  }, [open, contract]);

  const handleSubmit = (values: ContractSchema) => {
    const mutation = contract
      ? updateContract.mutateAsync({
          id: contract.id,
          team: values.team || contract.teamShortName,
          startSeason: values.startSeason,
          endSeason: values.endSeason,
          contractType: values.contractType,
          signingDate: values.signingDate,
          contractEndReason: values.contractEndReason,
        })
      : createContract.mutateAsync(values);

    mutation
      .then(() => {
        toast.success(contract ? "Contract updated" : "Contract added");
        onClose();
      })
      .catch((error) => {
        const message =
          (error as { response?: { data?: { detail?: string } } })?.response
            ?.data?.detail ?? "Could not save this contract.";
        toast.error(message);
      });
  };

  const handleCancel = () => {
    form.reset(toFormValues(contract));
    onClose();
  };

  return {
    form,
    handleSubmit: form.handleSubmit(handleSubmit),
    handleCancel,
    isSubmitting: createContract.isPending || updateContract.isPending,
  };
};

const toFormValues = (contract: PlayerContractType | null): ContractSchema => {
  return {
    team: "",
    startSeason: contract?.startSeason ?? "",
    endSeason: contract?.endSeason ?? "",
    contractType: contract?.contractType ?? "",
    signingDate: contract?.signingDate ?? "",
    contractEndReason: contract?.contractEndReason ?? "",
  };
};
