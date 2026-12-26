import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { toast } from "sonner";
import { PlayerProfileType } from "@/app/api/type/player-profile";
import { useUpdatePlayerProfile } from "@/app/api/react-query/player-profile";
import { editPlayerSchema, EditPlayerSchema } from "./util";

type UseEditPlayerDialogWizardArgs = {
  orgId: string;
  playerId: string;
  open: boolean;
  onClose: () => void;
  profile: PlayerProfileType;
};

export const useEditPlayerDialogWizard = ({
  orgId,
  playerId,
  open,
  onClose,
  profile,
}: UseEditPlayerDialogWizardArgs) => {
  const updateProfile = useUpdatePlayerProfile(orgId, playerId);

  const form = useForm<EditPlayerSchema>({
    resolver: yupResolver(editPlayerSchema),
    defaultValues: toFormValues(profile),
  });

  useEffect(() => {
    if (!open) return;
    form.reset(toFormValues(profile));
  }, [open, profile]);

  const handleSubmit = (values: EditPlayerSchema) => {
    updateProfile.mutate(values, {
      onSuccess: () => {
        toast.success("Player updated");
        onClose();
      },
      onError: (error) => {
        const message =
          (error as { response?: { data?: { detail?: string } } })?.response
            ?.data?.detail ?? "Could not save this player.";
        toast.error(message);
      },
    });
  };

  const handleCancel = () => {
    form.reset(toFormValues(profile));
    onClose();
  };

  return {
    form,
    handleSubmit: form.handleSubmit(handleSubmit),
    handleCancel,
    isSubmitting: updateProfile.isPending,
  };
};

const toFormValues = (profile: PlayerProfileType): EditPlayerSchema => {
  return {
    firstName: profile.firstName,
    preferredFirstName: profile.preferredFirstName ?? "",
    lastName: profile.lastName,
    preferredLastName: profile.preferredLastName ?? "",
    dateOfBirth: profile.dateOfBirth ?? "",
    height: profile.height ?? "",
    position: profile.position ?? "",
    secondaryPosition: profile.secondaryPosition ?? "",
    state: profile.state ?? "",
    preferredFoot: profile.preferredFoot ?? "",
    juniorTeam: profile.juniorTeam ?? "",
    externalId: profile.externalId ?? "",
  };
};
