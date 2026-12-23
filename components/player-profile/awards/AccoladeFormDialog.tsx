"use client";

import { useEffect, useState } from "react";
import { PlayerAccoladeType } from "@/app/api/type/player-profile";
import {
  useCreateAccolade,
  useUpdateAccolade,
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
import { toast } from "sonner";

type AccoladeFormDialogProps = {
  orgId: string;
  playerId: string;
  open: boolean;
  onClose: () => void;
  accolade: PlayerAccoladeType | null;
};

export function AccoladeFormDialog({
  orgId,
  playerId,
  open,
  onClose,
  accolade,
}: AccoladeFormDialogProps) {
  const createAccolade = useCreateAccolade(orgId, playerId);
  const updateAccolade = useUpdateAccolade(orgId, playerId);

  const [season, setSeason] = useState("");
  const [accoladeCategory, setAccoladeCategory] = useState("");
  const [accoladeName, setAccoladeName] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (!open) return;
    setSeason(accolade?.season ?? "");
    setAccoladeCategory(accolade?.accoladeCategory ?? "");
    setAccoladeName(accolade?.accoladeName ?? "");
    setErrors({});
  }, [open, accolade]);

  const handleSubmit = async () => {
    const nextErrors: Record<string, string> = {};
    if (!season) nextErrors.season = "This field is required.";
    if (!accoladeName) nextErrors.accoladeName = "This field is required.";
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    try {
      if (accolade) {
        await updateAccolade.mutateAsync({
          id: accolade.id,
          season,
          accoladeCategory,
          accoladeName,
        });
        toast.success("Award updated");
      } else {
        await createAccolade.mutateAsync({ season, accoladeCategory, accoladeName });
        toast.success("Award added");
      }
      onClose();
    } catch (error) {
      const message =
        (error as { response?: { data?: { detail?: string } } })?.response
          ?.data?.detail ?? "Could not save this award.";
      setErrors({ form: message });
    }
  };

  const isSubmitting = createAccolade.isPending || updateAccolade.isPending;

  return (
    <Dialog open={open} onOpenChange={(next) => !next && onClose()}>
      <DialogContent className="w-[420px] max-w-[calc(100vw-2rem)]">
        <DialogHeader>
          <DialogTitle>{accolade ? "Edit award" : "Add award"}</DialogTitle>
        </DialogHeader>

        <div className="flex flex-col gap-3.5 py-2">
          {errors.form && (
            <p className="rounded-md bg-destructive/10 px-3 py-2 text-[12px] text-destructive">
              {errors.form}
            </p>
          )}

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
              Category
            </Label>
            <Input
              value={accoladeCategory}
              onChange={(e) => setAccoladeCategory(e.target.value)}
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <Label className="text-[11.5px] font-bold uppercase tracking-wide text-foreground">
              Award<span className="text-destructive"> *</span>
            </Label>
            <Input
              value={accoladeName}
              onChange={(e) => setAccoladeName(e.target.value)}
            />
            {errors.accoladeName && (
              <p className="text-[11px] text-destructive">{errors.accoladeName}</p>
            )}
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
