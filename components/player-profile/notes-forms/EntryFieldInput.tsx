import { FormTemplateField } from "@/app/api/type/player-profile";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { cn } from "@/lib/utils";

type EntryFieldInputProps = {
  field: FormTemplateField;
  value: string;
  error?: string;
  onChange: (value: string) => void;
};

export const EntryFieldInput = ({
  field,
  value,
  error,
  onChange,
}: EntryFieldInputProps) => {
  return (
    <div className="flex flex-col gap-1.5">
      <Label className="text-[11.5px] font-bold uppercase tracking-wide text-foreground">
        {field.label}
        {!field.nullable && <span className="text-destructive"> *</span>}
      </Label>

      {field.fieldType === "SliderInputType" ? (
        <div className="flex items-center gap-3">
          <Slider
            min={field.minValue ?? 0}
            max={field.maxValue ?? 10}
            step={1}
            value={[value ? Number(value) : (field.minValue ?? 0)]}
            onValueChange={([next]) => onChange(String(next))}
          />
          <span className="w-6 text-right text-[12.5px] tabular-nums">
            {value || field.minValue || 0}
          </span>
        </div>
      ) : (
        <Input
          type={
            field.fieldType === "DateInputType"
              ? "date"
              : field.fieldType === "IntegerInputType"
                ? "number"
                : "text"
          }
          minLength={field.minLength}
          maxLength={field.maxLength}
          min={field.minValue}
          max={field.maxValue}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className={cn(
            "h-9 border-border bg-background text-[13px]",
            error && "border-destructive",
          )}
        />
      )}

      {error && <p className="text-[11px] text-destructive">{error}</p>}
    </div>
  );
};
