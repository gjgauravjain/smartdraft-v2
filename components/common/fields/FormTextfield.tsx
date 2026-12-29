"use client";

import { HTMLAttributes, HTMLInputTypeAttribute, ReactNode } from "react";
import { Control, FieldValues, FieldPath } from "react-hook-form";
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import RequiredLabel from "./RequiredLabel";

interface FormTextFieldProps<T extends FieldValues> {
  control: Control<T>;
  name: FieldPath<T>;
  label: ReactNode;
  placeholder?: string;
  disabled?: boolean;
  className?: string;
  required?: boolean;
  italiseLabel?: boolean;
  type?: HTMLInputTypeAttribute;
  min?: number | string;
  step?: number | string;
  inputMode?: HTMLAttributes<HTMLInputElement>["inputMode"];
}

export function FormTextField<T extends FieldValues>({
  control,
  name,
  label,
  placeholder,
  disabled,
  className,
  required = false,
  italiseLabel,
  type = "text",
  min,
  step,
  inputMode,
}: FormTextFieldProps<T>) {
  return (
    <FormField
      control={control}
      name={name}
      render={({ field }) => (
        <FormItem className={className}>
          {label ? (
            <FormLabel
              className={cn(
                "text-[11.5px] font-bold text-foreground uppercase tracking-wide",
                italiseLabel && "italic",
              )}
            >
              <RequiredLabel showRequired={required}>{label}</RequiredLabel>
            </FormLabel>
          ) : null}
          <FormControl>
            <Input
              placeholder={placeholder}
              disabled={disabled}
              type={type}
              min={min}
              step={step}
              inputMode={inputMode}
              className={cn(
                "h-9 border-border bg-background text-[13px] text-foreground aria-invalid:border-destructive",
                italiseLabel && "placeholder:italic",
              )}
              {...field}
            />
          </FormControl>
          <FormMessage className="text-xs" />
        </FormItem>
      )}
    />
  );
}
