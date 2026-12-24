"use client";

import { ReactNode } from "react";
import { Control, FieldValues, FieldPath } from "react-hook-form";
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { DatePicker } from "@/components/ui/date-picker";
import { cn } from "@/lib/utils";
import RequiredLabel from "./RequiredLabel";

type FormDateFieldProps<T extends FieldValues> = {
  control: Control<T>;
  name: FieldPath<T>;
  label: ReactNode;
  placeholder?: string;
  disabled?: boolean;
  className?: string;
  required?: boolean;
};

export function FormDateField<T extends FieldValues>({
  control,
  name,
  label,
  placeholder,
  disabled,
  className,
  required,
}: FormDateFieldProps<T>) {
  return (
    <FormField
      control={control}
      name={name}
      render={({ field, fieldState }) => (
        <FormItem className={className}>
          {label ? (
            <FormLabel
              className={cn(
                "text-[11.5px] font-bold text-foreground uppercase tracking-wide",
              )}
            >
              <RequiredLabel showRequired={required}>{label}</RequiredLabel>
            </FormLabel>
          ) : null}
          <FormControl>
            <DatePicker
              value={field.value}
              onChange={field.onChange}
              placeholder={placeholder}
              disabled={disabled}
              invalid={!!fieldState.error}
            />
          </FormControl>
          <FormMessage className="text-xs" />
        </FormItem>
      )}
    />
  );
}
