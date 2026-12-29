"use client";

import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Form } from "@/components/ui/form";
import { Button } from "@/components/ui/button";
import { FormTextField } from "@/components/common/fields/FormTextfield";
import {
  FormSelectField,
  SelectOption,
} from "@/components/common/fields/FormSelectField";
import { FormDateField } from "@/components/common/fields/FormDateField";
import { useAgentFormDialogWizard } from "./useAgentFormDialogWizard";

type AgentFormDialogProps = {
  open: boolean;
  agencyOptions: SelectOption[];
  defaultCompanyId?: string;
  onClose: () => void;
};

export const AgentFormDialog = ({
  open,
  agencyOptions,
  defaultCompanyId,
  onClose,
}: AgentFormDialogProps) => {
  const { form, handleSubmit, isSubmitting } = useAgentFormDialogWizard({
    companyId: defaultCompanyId,
    onSuccess: onClose,
  });

  return (
    <Dialog open={open} onOpenChange={(next) => !next && onClose()}>
      <DialogContent className="w-[460px] max-w-[calc(100vw-2rem)]">
        <Form {...form}>
          <form onSubmit={handleSubmit}>
            <DialogHeader>
              <DialogTitle>Add agent</DialogTitle>
            </DialogHeader>

            <div className="flex flex-col gap-4 py-4">
              <FormSelectField
                control={form.control}
                name="companyId"
                label="Agency"
                placeholder="Choose an agency"
                options={agencyOptions}
                isSearchable
                required
              />
              <div className="grid grid-cols-2 gap-3">
                <FormTextField
                  control={form.control}
                  name="firstName"
                  label="First name"
                />
                <FormTextField
                  control={form.control}
                  name="lastName"
                  label="Last name"
                  required
                />
              </div>
              <FormTextField
                control={form.control}
                name="position"
                label="Position"
                placeholder="Manager"
              />
              <div className="grid grid-cols-2 gap-3">
                <FormTextField
                  control={form.control}
                  name="phone"
                  label="Phone"
                  type="tel"
                />
                <FormTextField
                  control={form.control}
                  name="email"
                  label="Email"
                  type="email"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <FormDateField
                  control={form.control}
                  name="startDate"
                  label="Start date"
                />
                <FormDateField
                  control={form.control}
                  name="endDate"
                  label="End date"
                />
              </div>
            </div>

            <DialogFooter>
              <Button type="button" variant="outline" onClick={onClose}>
                Cancel
              </Button>
              <Button type="submit" isLoading={isSubmitting}>
                Add agent
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
};
