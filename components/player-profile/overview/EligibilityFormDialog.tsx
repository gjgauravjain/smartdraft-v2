"use client";

import { useEffect, useState } from "react";
import { PlayerEligibilityRowType } from "@/app/api/type/player-profile";
import { useGetTeams } from "@/app/api/react-query/common";
import {
  useCreateEligibility,
  useUpdateEligibility,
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

type EligibilityFormDialogProps = {
  orgId: string;
  playerId: string;
  open: boolean;
  onClose: () => void;
  row: PlayerEligibilityRowType | null;
};

export function EligibilityFormDialog({
  orgId,
  playerId,
  open,
  onClose,
  row,
}: EligibilityFormDialogProps) {
  const { data: teams = [] } = useGetTeams();
  const createEligibility = useCreateEligibility(orgId, playerId);
  const updateEligibility = useUpdateEligibility(orgId, playerId);

  const [eligibilityType, setEligibilityType] = useState("");
  const [season, setSeason] = useState("");
  const [teamId, setTeamId] = useState("");
  const [eligibilityStatus, setEligibilityStatus] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (!open) return;
    setEligibilityType(row?.eligibilityType ?? "");
    setSeason(row?.season ?? "");
    setTeamId(row?.teamId ?? "");
    setEligibilityStatus(row?.eligibilityStatus ?? "");
    setErrors({});
  }, [open, row]);

  const handleSubmit = async () => {
    const nextErrors: Record<string, string> = {};
    if (!eligibilityType) nextErrors.eligibilityType = "This field is required.";
    if (!season) nextErrors.season = "This field is required.";
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    try {
      if (row) {
        await updateEligibility.mutateAsync({
          id: row.id,
          eligibilityType,
          season,
          teamId: teamId || null,
          eligibilityStatus,
        });
        toast.success("Eligibility updated");
      } else {
        await createEligibility.mutateAsync({
          eligibilityType,
          season,
          teamId: teamId || null,
          eligibilityStatus,
        });
        toast.success("Eligibility added");
      }
      onClose();
    } catch (error) {
      const message =
        (error as { response?: { data?: { detail?: string } } })?.response
          ?.data?.detail ?? "Could not save this eligibility.";
      setErrors({ form: message });
    }
  };

  const isSubmitting = createEligibility.isPending || updateEligibility.isPending;

  return (
    <Dialog open={open} onOpenChange={(next) => !next && onClose()}>
      <DialogContent className="w-[420px] max-w-[calc(100vw-2rem)]">
        <DialogHeader>
          <DialogTitle>{row ? "Edit eligibility" : "Add eligibility"}</DialogTitle>
        </DialogHeader>

        <div className="flex flex-col gap-3.5 py-2">
          {errors.form && (
            <p className="rounded-md bg-destructive/10 px-3 py-2 text-[12px] text-destructive">
              {errors.form}
            </p>
          )}

          <div className="flex flex-col gap-1.5">
            <Label className="text-[11.5px] font-bold uppercase tracking-wide text-foreground">
              Type<span className="text-destructive"> *</span>
            </Label>
            <Input
              value={eligibilityType}
              onChange={(e) => setEligibilityType(e.target.value)}
            />
            {errors.eligibilityType && (
              <p className="text-[11px] text-destructive">
                {errors.eligibilityType}
              </p>
            )}
          </div>

          <div className="flex flex-col gap-1.5">
            <Label className="text-[11.5px] font-bold uppercase tracking-wide text-foreground">
              Season<span className="text-destructive"> *</span>
            </Label>
            <Input value={season} onChange={(e) => setSeason(e.target.value)} />
            {errors.season && (
              <p className="text-[11px] text-destructive">{errors.season}</p>
            )}
          </div>

          <div className="flex flex-col gap-1.5">
            <Label className="text-[11.5px] font-bold uppercase tracking-wide text-foreground">
              Club
            </Label>
            <Select value={teamId} onValueChange={setTeamId}>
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
          </div>

          <div className="flex flex-col gap-1.5">
            <Label className="text-[11.5px] font-bold uppercase tracking-wide text-foreground">
              Status
            </Label>
            <Input
              value={eligibilityStatus}
              onChange={(e) => setEligibilityStatus(e.target.value)}
            />
          </div>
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
