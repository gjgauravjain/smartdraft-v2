"use client";

import { UseFormReturn } from "react-hook-form";
import { PlayerDatabaseOptions } from "@/app/api/type/player-database";
import { FormDateField } from "@/components/common/fields/FormDateField";
import { FormSelectField } from "@/components/common/fields/FormSelectField";
import { FormTextField } from "@/components/common/fields/FormTextfield";
import { PositionChipGroup } from "./PositionChipGroup";
import { PreferredFootToggle } from "./PreferredFootToggle";
import { PlayerDetailsFormValues } from "./type";

type DetailsTabProps = {
  form: UseFormReturn<PlayerDetailsFormValues>;
  options: PlayerDatabaseOptions;
  disabled: boolean;
};

export const DetailsTab = ({ form, options, disabled }: DetailsTabProps) => {
  const secondaryPositionOptions = options.positions.filter(
    (p) => p.value !== "Unknown",
  );

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      <FormTextField
        control={form.control}
        name="firstName"
        label="First name"
        required
        disabled={disabled}
      />
      <FormTextField
        control={form.control}
        name="lastName"
        label="Last name"
        required
        disabled={disabled}
      />
      <FormTextField
        control={form.control}
        name="preferredFirstName"
        label="Preferred first name"
        disabled={disabled}
      />
      <FormTextField
        control={form.control}
        name="preferredLastName"
        label="Preferred last name"
        disabled={disabled}
      />
      <FormDateField
        control={form.control}
        name="dateOfBirth"
        label="Date of birth"
        disabled={disabled}
      />
      <FormTextField
        control={form.control}
        name="height"
        label="Height (cm)"
        type="number"
        inputMode="numeric"
        disabled={disabled}
      />
      <FormSelectField
        control={form.control}
        name="state"
        label="State"
        options={options.states}
        disabled={disabled}
      />
      <PreferredFootToggle
        control={form.control}
        name="preferredFoot"
        label="Preferred foot"
        disabled={disabled}
      />

      <PositionChipGroup
        control={form.control}
        name="position"
        label="Position"
        options={options.positions}
        disabled={disabled}
      />
      <PositionChipGroup
        control={form.control}
        name="secondaryPosition"
        label="Secondary position"
        options={secondaryPositionOptions}
        allowClear
        disabled={disabled}
      />

      <FormTextField
        control={form.control}
        name="juniorTeam"
        label="Junior club"
        disabled={disabled}
      />
      <FormTextField
        control={form.control}
        name="externalId"
        label="Champion Data ID"
        disabled={disabled}
      />
    </div>
  );
};
