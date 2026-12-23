"use client";

import { useEffect, useState } from "react";
import { PlayerProfileType } from "@/app/api/type/player-profile";
import {
  EditPlayerInput,
  useUpdatePlayerProfile,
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

type EditPlayerDialogProps = {
  orgId: string;
  playerId: string;
  open: boolean;
  onClose: () => void;
  profile: PlayerProfileType;
};

export function EditPlayerDialog({
  orgId,
  playerId,
  open,
  onClose,
  profile,
}: EditPlayerDialogProps) {
  const updateProfile = useUpdatePlayerProfile(orgId, playerId);
  const [form, setForm] = useState<EditPlayerInput>(toFormState(profile));
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (!open) return;
    setForm(toFormState(profile));
    setErrors({});
  }, [open, profile]);

  const setField = <K extends keyof EditPlayerInput>(
    key: K,
    value: EditPlayerInput[K],
  ) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: "" }));
  };

  const handleSubmit = async () => {
    const nextErrors: Record<string, string> = {};
    if (!form.firstName) nextErrors.firstName = "This field is required.";
    if (!form.lastName) nextErrors.lastName = "This field is required.";
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    try {
      await updateProfile.mutateAsync(form);
      toast.success("Player updated");
      onClose();
    } catch (error) {
      const message =
        (error as { response?: { data?: { detail?: string } } })?.response
          ?.data?.detail ?? "Could not save this player.";
      setErrors({ form: message });
    }
  };

  return (
    <Dialog open={open} onOpenChange={(next) => !next && onClose()}>
      <DialogContent className="w-[520px] max-w-[calc(100vw-2rem)]">
        <DialogHeader>
          <DialogTitle>Edit player</DialogTitle>
        </DialogHeader>

        <div className="flex max-h-[60vh] flex-col gap-3.5 overflow-y-auto py-2">
          {errors.form && (
            <p className="rounded-md bg-destructive/10 px-3 py-2 text-[12px] text-destructive">
              {errors.form}
            </p>
          )}

          <div className="grid grid-cols-2 gap-3">
            <Field label="First name" error={errors.firstName} required>
              <Input
                value={form.firstName}
                onChange={(e) => setField("firstName", e.target.value)}
              />
            </Field>
            <Field label="Preferred first name">
              <Input
                value={form.preferredFirstName}
                onChange={(e) => setField("preferredFirstName", e.target.value)}
              />
            </Field>
            <Field label="Last name" error={errors.lastName} required>
              <Input
                value={form.lastName}
                onChange={(e) => setField("lastName", e.target.value)}
              />
            </Field>
            <Field label="Preferred last name">
              <Input
                value={form.preferredLastName}
                onChange={(e) => setField("preferredLastName", e.target.value)}
              />
            </Field>
            <Field label="Date of birth">
              <Input
                type="date"
                value={form.dateOfBirth}
                onChange={(e) => setField("dateOfBirth", e.target.value)}
              />
            </Field>
            <Field label="Height">
              <Input
                value={form.height}
                onChange={(e) => setField("height", e.target.value)}
              />
            </Field>
            <Field label="Position">
              <Input
                value={form.position}
                onChange={(e) => setField("position", e.target.value)}
              />
            </Field>
            <Field label="Secondary position">
              <Input
                value={form.secondaryPosition}
                onChange={(e) => setField("secondaryPosition", e.target.value)}
              />
            </Field>
            <Field label="State">
              <Input
                value={form.state}
                onChange={(e) => setField("state", e.target.value)}
              />
            </Field>
            <Field label="Preferred foot">
              <Input
                value={form.preferredFoot}
                onChange={(e) => setField("preferredFoot", e.target.value)}
              />
            </Field>
            <Field label="Junior team">
              <Input
                value={form.juniorTeam}
                onChange={(e) => setField("juniorTeam", e.target.value)}
              />
            </Field>
            <Field label="External ID">
              <Input
                value={form.externalId}
                onChange={(e) => setField("externalId", e.target.value)}
              />
            </Field>
          </div>
        </div>

        <DialogFooter>
          <Button
            variant="outline"
            onClick={onClose}
            disabled={updateProfile.isPending}
          >
            Cancel
          </Button>
          <Button onClick={handleSubmit} isLoading={updateProfile.isPending}>
            Save
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function toFormState(profile: PlayerProfileType): EditPlayerInput {
  return {
    firstName: profile.firstName,
    preferredFirstName: profile.preferredFirstName,
    lastName: profile.lastName,
    preferredLastName: profile.preferredLastName,
    dateOfBirth: profile.dateOfBirth ?? "",
    height: profile.height ?? "",
    position: profile.position ?? "",
    secondaryPosition: profile.secondaryPosition ?? "",
    state: profile.state ?? "",
    preferredFoot: profile.preferredFoot ?? "",
    juniorTeam: profile.juniorTeam ?? "",
    externalId: profile.externalId ?? "",
  };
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
