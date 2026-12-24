"use client";

import { useState } from "react";
import dayjs from "dayjs";
import { CalendarIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { cn } from "@/lib/utils";

type DatePickerProps = {
  value?: string;
  onChange: (value: string) => void;
  placeholder?: string;
  disabled?: boolean;
  className?: string;
  invalid?: boolean;
};

export const DatePicker = ({
  value,
  onChange,
  placeholder = "Select a date",
  disabled,
  className,
  invalid,
}: DatePickerProps) => {
  const [open, setOpen] = useState(false);
  const selected = value && dayjs(value).isValid() ? dayjs(value).toDate() : undefined;

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          type="button"
          variant="outline"
          disabled={disabled}
          aria-invalid={invalid}
          className={cn(
            "h-9 w-full justify-start border-border bg-background text-[13px] font-normal text-foreground aria-invalid:border-destructive",
            !selected && "text-muted-foreground",
            className,
          )}
        >
          <CalendarIcon className="h-4 w-4" />
          {selected ? dayjs(selected).format("DD MMM YYYY") : placeholder}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-0" align="start">
        <Calendar
          mode="single"
          selected={selected}
          onSelect={(date) => {
            if (!date) return;
            onChange(dayjs(date).format("YYYY-MM-DD"));
            setOpen(false);
          }}
        />
      </PopoverContent>
    </Popover>
  );
};
