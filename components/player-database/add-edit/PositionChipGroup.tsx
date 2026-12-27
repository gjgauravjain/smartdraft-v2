"use client";

import { Control, FieldPath, FieldValues } from "react-hook-form";
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { PlayerDatabasePositionOption } from "@/app/api/type/player-database";
import { cn } from "@/lib/utils";

type PositionChipGroupProps<T extends FieldValues> = {
  control: Control<T>;
  name: FieldPath<T>;
  label: string;
  options: PlayerDatabasePositionOption[];
  allowClear?: boolean;
  disabled?: boolean;
};

export function PositionChipGroup<T extends FieldValues>({
  control,
  name,
  label,
  options,
  allowClear,
  disabled,
}: PositionChipGroupProps<T>) {
  return (
    <FormField
      control={control}
      name={name}
      render={({ field }) => {
        const selected = options.find((o) => o.value === field.value);

        const handleClick = (value: string) => {
          if (allowClear && field.value === value) {
            field.onChange("");
            return;
          }
          field.onChange(value);
        };

        return (
          <FormItem>
            <FormLabel className="flex items-center gap-1.5 text-[11.5px] font-bold uppercase tracking-wide text-foreground">
              {label}
              <span className="normal-case text-muted-foreground">
                {selected ? selected.label : "None"}
              </span>
            </FormLabel>
            <FormControl>
              <div
                role="radiogroup"
                aria-label={label}
                className="flex flex-wrap gap-1.5"
              >
                {options.map((option) => {
                  const isSelected = field.value === option.value;
                  return (
                    <button
                      key={option.value}
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      title={option.label}
                      disabled={disabled}
                      onClick={() => handleClick(option.value)}
                      className={cn(
                        "flex h-9 min-w-9 flex-1 items-center justify-center rounded-md border text-[12.5px] font-semibold transition-colors sm:h-[36px]",
                        isSelected
                          ? "border-primary bg-primary text-primary-foreground"
                          : "border-border bg-background text-muted-foreground hover:bg-muted",
                        disabled && "cursor-not-allowed opacity-50",
                      )}
                    >
                      {option.shortLabel}
                    </button>
                  );
                })}
              </div>
            </FormControl>
            <FormMessage className="text-xs" />
          </FormItem>
        );
      }}
    />
  );
}
