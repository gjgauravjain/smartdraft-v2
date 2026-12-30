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
import { useAgencyFormDialogWizard } from "./useAgencyFormDialogWizard";

type AgencyFormDialogProps = {
  open: boolean;
  onClose: () => void;
};

export const AgencyFormDialog = ({ open, onClose }: AgencyFormDialogProps) => {
  const { form, handleSubmit, isSubmitting } = useAgencyFormDialogWizard({
    onSuccess: onClose,
  });

  return (
    <Dialog open={open} onOpenChange={(next) => !next && onClose()}>
      <DialogContent className="w-[440px] max-w-[calc(100vw-2rem)]">
        <Form {...form}>
          <form onSubmit={handleSubmit}>
            <DialogHeader>
              <DialogTitle>Add agency</DialogTitle>
            </DialogHeader>

            <div className="flex flex-col gap-4 py-4">
              <FormTextField
                control={form.control}
                name="name"
                label="Name"
                placeholder="Agency name"
                required
              />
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
              <FormTextField
                control={form.control}
                name="website"
                label="Website"
                type="url"
              />
            </div>

            <DialogFooter>
              <Button type="button" variant="outline" onClick={onClose}>
                Cancel
              </Button>
              <Button type="submit" isLoading={isSubmitting}>
                Add agency
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
};
