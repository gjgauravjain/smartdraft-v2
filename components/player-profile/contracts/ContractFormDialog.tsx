"use client";

import { useEffect, useState } from "react";
import { PlayerContractType } from "@/app/api/type/player-profile";
import { useGetTeams } from "@/app/api/react-query/common";
import {
  useCreateContract,
  useGetContractEndReasons,
  useGetContractTypeOptions,
  useUpdateContract,
} from "@/app/api/react-query/player-profile";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "sonner";

type ContractFormDialogProps = {
  orgId: string;
  playerId: string;
  open: boolean;
  onClose: () => void;
  contract: PlayerContractType | null;
};

type ContractFormState = {
  team: string;
  startSeason: string;
  endSeason: string;
  contractType: string;
  signingDate: string;
  contractEndReason: string;
};

const EMPTY_FORM: ContractFormState = {
  team: "",
  startSeason: "",
  endSeason: "",
  contractType: "",
  signingDate: "",
  contractEndReason: "",
};

export function ContractFormDialog({
  orgId,
  playerId,
  open,
  onClose,
  contract,
}: ContractFormDialogProps) {
  const { data: teams = [] } = useGetTeams();
  const { data: contractTypeOptions = {} } = useGetContractTypeOptions(open);
  const { data: endReasons = [] } = useGetContractEndReasons(open);
  const createContract = useCreateContract(orgId, playerId);
  const updateContract = useUpdateContract(orgId, playerId);

  const [form, setForm] = useState<ContractFormState>(EMPTY_FORM);
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (!open) return;
    setErrors({});
    if (contract) {
      setForm({
        team: "",
        startSeason: contract.startSeason,
        endSeason: contract.endSeason,
        contractType: contract.contractType,
        signingDate: contract.signingDate ?? "",
        contractEndReason: contract.contractEndReason ?? "",
      });
    } else {
      setForm(EMPTY_FORM);
    }
  }, [open, contract]);

  const setField = <K extends keyof ContractFormState>(
    key: K,
    value: ContractFormState[K],
  ) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: "" }));
  };

  const handleSubmit = async () => {
    const nextErrors: Record<string, string> = {};
    if (!contract && !form.team) nextErrors.team = "This field is required.";
    if (!form.signingDate) nextErrors.signingDate = "This field is required.";
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    try {
      if (contract) {
        await updateContract.mutateAsync({
          id: contract.id,
          team: form.team || contract.teamShortName,
          startSeason: form.startSeason,
          endSeason: form.endSeason,
          contractType: form.contractType,
          signingDate: form.signingDate,
          contractEndReason: form.contractEndReason,
        });
        toast.success("Contract updated");
      } else {
        await createContract.mutateAsync({
          team: form.team,
          startSeason: form.startSeason,
          endSeason: form.endSeason,
          contractType: form.contractType,
          signingDate: form.signingDate,
          contractEndReason: form.contractEndReason,
        });
        toast.success("Contract added");
      }
      onClose();
    } catch (error) {
      const message =
        (error as { response?: { data?: { detail?: string } } })?.response
          ?.data?.detail ?? "Could not save this contract.";
      setErrors({ form: message });
    }
  };

  const isSubmitting = createContract.isPending || updateContract.isPending;

  return (
    <Dialog open={open} onOpenChange={(next) => !next && onClose()}>
      <DialogContent className="w-[480px] max-w-[calc(100vw-2rem)]">
        <DialogHeader>
          <DialogTitle>{contract ? "Edit contract" : "Add contract"}</DialogTitle>
        </DialogHeader>

        <div className="flex flex-col gap-3.5 py-2">
          {errors.form && (
            <p className="rounded-md bg-destructive/10 px-3 py-2 text-[12px] text-destructive">
              {errors.form}
            </p>
          )}

          {!contract && (
            <Field label="Club" error={errors.team} required>
              <Select value={form.team} onValueChange={(v) => setField("team", v)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select a club" />
                </SelectTrigger>
                <SelectContent>
                  {teams.map((team) => (
                    <SelectItem key={team.id} value={team.id}>
                      {team.teamNames}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </Field>
          )}

          <div className="grid grid-cols-2 gap-3">
            <Field label="Start season">
              <Input
                value={form.startSeason}
                onChange={(e) => setField("startSeason", e.target.value)}
              />
            </Field>
            <Field label="End season">
              <Input
                value={form.endSeason}
                onChange={(e) => setField("endSeason", e.target.value)}
              />
            </Field>
          </div>

          <Field label="Contract type">
            <Select
              value={form.contractType}
              onValueChange={(v) => setField("contractType", v)}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select a contract type" />
              </SelectTrigger>
              <SelectContent>
                {Object.entries(contractTypeOptions).map(([code, label]) => (
                  <SelectItem key={code} value={code}>
                    {label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </Field>

          <Field label="Signing date" error={errors.signingDate} required>
            <Input
              type="date"
              value={form.signingDate}
              onChange={(e) => setField("signingDate", e.target.value)}
            />
          </Field>

          <Field label="End reason">
            <Select
              value={form.contractEndReason}
              onValueChange={(v) => setField("contractEndReason", v)}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select an end reason" />
              </SelectTrigger>
              <SelectContent>
                {endReasons.map((reason) => (
                  <SelectItem key={reason.code} value={reason.code}>
                    {reason.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </Field>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose} disabled={isSubmitting}>
            Cancel
          </Button>
          <Button onClick={handleSubmit} isLoading={isSubmitting}>
            Save
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function Field({
  label,
  required,
  error,
  children,
}: {
  label: string;
  required?: boolean;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <Label className="text-[11.5px] font-bold uppercase tracking-wide text-foreground">
        {label}
        {required && <span className="text-destructive"> *</span>}
      </Label>
      {children}
      {error && <p className="text-[11px] text-destructive">{error}</p>}
    </div>
  );
}
