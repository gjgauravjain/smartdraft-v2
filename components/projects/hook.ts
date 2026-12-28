import {
  useCreateProject,
  useGetDraftOptions,
  useRenameProject,
} from "@/app/api/react-query/projects";
import { useGetTeams } from "@/app/api/react-query/common";
import { getErrorMessage } from "@/lib/api-client";
import { yupResolver } from "@hookform/resolvers/yup";
import { useEffect, useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { ProjectFormModalProps, ProjectFormValues } from "./type";
import {
  getProjectFormDefaults,
  getRenameFieldErrors,
  projectFormSchema,
  projectToFormValues,
  toDraftSelectOptions,
  toTeamSelectOptions,
} from "./util";

export const useProjectFormModal = ({
  open,
  onOpenChange,
  project,
  defaultTeamId,
  onCreated,
  onRenamed,
}: ProjectFormModalProps) => {
  const isEditing = !!project;
  const { data: draftOptions = [] } = useGetDraftOptions();
  const { data: teams = [] } = useGetTeams();
  const { mutate: createProject, isPending: isCreating } = useCreateProject();
  const { mutate: renameProject, isPending: isRenaming } = useRenameProject();
  const [formError, setFormError] = useState<string | null>(null);

  const form = useForm<ProjectFormValues>({
    resolver: yupResolver(projectFormSchema),
    defaultValues: getProjectFormDefaults(defaultTeamId),
  });

  useEffect(() => {
    if (!open) {
      return;
    }

    setFormError(null);
    form.reset(
      project
        ? projectToFormValues(project)
        : getProjectFormDefaults(defaultTeamId),
    );
  }, [open, project, defaultTeamId, form]);

  const descriptionLength = form.watch("projectDescription")?.length ?? 0;

  const draftTypeOptions = useMemo(
    () => toDraftSelectOptions(draftOptions),
    [draftOptions],
  );

  const teamOptions = useMemo(() => toTeamSelectOptions(teams), [teams]);

  const handleCancel = () => {
    form.reset();
    setFormError(null);
    onOpenChange(false);
  };

  const handleSubmit = form.handleSubmit((values: ProjectFormValues) => {
    setFormError(null);

    if (isEditing && project) {
      renameProject(
        {
          projectId: project.id,
          name: values.projectName,
          description: values.projectDescription,
        },
        {
          onSuccess: (updatedProject) => {
            toast.success("Saved");
            form.reset();
            onOpenChange(false);
            onRenamed?.(updatedProject);
          },
          onError: (error) => {
            const fieldErrors = getRenameFieldErrors(
              (error as { response?: { data?: unknown } })?.response?.data,
            );

            if (fieldErrors.projectName) {
              form.setError("projectName", { message: fieldErrors.projectName });
            }
            if (fieldErrors.projectDescription) {
              form.setError("projectDescription", {
                message: fieldErrors.projectDescription,
              });
            }

            setFormError(getErrorMessage(error, "Failed to save changes"));
          },
        },
      );
      return;
    }

    const draftYear =
      draftOptions.find((option) => option.value === values.draftType)?.year ??
      "";

    createProject(
      { ...values, draftYear },
      {
        onSuccess: (createdProject) => {
          toast.success("Created " + createdProject.projectName);
          form.reset();
          onOpenChange(false);
          onCreated?.(createdProject);
        },
        onError: (error) => {
          setFormError(getErrorMessage(error, "Failed to create project"));
        },
      },
    );
  });

  return {
    form,
    isEditing,
    isSubmitting: isCreating || isRenaming,
    descriptionLength,
    draftTypeOptions,
    teamOptions,
    formError,
    handleCancel,
    handleSubmit,
  };
};
