"use client";

import { ConfirmDangerDialog } from "@/components/common/ConfirmDangerDialog";
import { DeleteProjectTarget } from "./type";
import { getProjectDeleteDescription } from "./util";

type DeleteProjectDialogProps = {
  target: DeleteProjectTarget | null;
  error: string | null;
  isLoading: boolean;
  onClose: () => void;
  onConfirm: () => void;
};

export const DeleteProjectDialog = ({
  target,
  error,
  isLoading,
  onClose,
  onConfirm,
}: DeleteProjectDialogProps) => {
  if (!target) return null;

  const descriptionParts = [getProjectDeleteDescription(target.row)];

  if (target.nextCurrentName) {
    descriptionParts.push(
      `${target.nextCurrentName} will become your current project.`,
    );
  }

  return (
    <ConfirmDangerDialog
      open={!!target}
      onOpenChange={(open) => !open && onClose()}
      title="Delete project"
      subtitle={target.row.name}
      description={[error, ...descriptionParts].filter(Boolean).join(" ")}
      actionLabel="Delete project"
      onConfirm={onConfirm}
      isLoading={isLoading}
    />
  );
};
