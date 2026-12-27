import { ProjectSummaryRow, ProjectType } from "@/app/api/type/projects";

export type ProjectRenameTarget = {
  id: string;
  name: string;
  description: string;
  draftTypeLabel: string;
  year: string;
  clubName: string;
};

export type ProjectFormModalProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  project?: ProjectRenameTarget | null;
  defaultTeamId?: string;
  onCreated?: (project: ProjectType) => void;
  onRenamed?: (project: ProjectSummaryRow) => void;
};

export type ProjectFormValues = {
  projectName: string;
  projectDescription: string;
  draftType: string;
  team: string;
};
