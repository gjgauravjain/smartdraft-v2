"use client";

import { Control, FieldPath, FieldValues } from "react-hook-form";
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { cn } from "@/lib/utils";

const FOOT_OPTIONS = [
  { value: "right", label: "Right" },
  { value: "left", label: "Left" },
];

type PreferredFootToggleProps<T extends FieldValues> = {
  control: Control<T>;
  name: FieldPath<T>;
  label: string;
  disabled?: boolean;
};

export function PreferredFootToggle<T extends FieldValues>({
  control,
  name,
  label,
  disabled,
}: PreferredFootToggleProps<T>) {
  return (
    <FormField
      control={control}
      name={name}
      render={({ field }) => (
        <FormItem>
          <FormLabel className="text-[11.5px] font-bold uppercase tracking-wide text-foreground">
            {label}
          </FormLabel>
          <FormControl>
            <div className="flex gap-1.5">
              {FOOT_OPTIONS.map((option) => {
                const isSelected = field.value === option.value;
                return (
                  <button
                    key={option.value}
                    type="button"
                    disabled={disabled}
                    onClick={() =>
                      field.onChange(isSelected ? "" : option.value)
                    }
                    className={cn(
                      "h-9 flex-1 rounded-md border text-[12.5px] font-semibold transition-colors",
                      isSelected
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border bg-background text-muted-foreground hover:bg-muted",
                      disabled && "cursor-not-allowed opacity-50",
                    )}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>
          </FormControl>
          <FormMessage className="text-xs" />
        </FormItem>
      )}
    />
  );
}
