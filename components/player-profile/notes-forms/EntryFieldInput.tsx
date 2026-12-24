import { FormTemplateField } from "@/app/api/type/player-profile";
import { Label } from "@/components/ui/label";
import { EntryFieldValueInput } from "./EntryFieldValueInput";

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

      <EntryFieldValueInput
        field={field}
        value={value}
        error={error}
        onChange={onChange}
      />

      {error && <p className="text-[11px] text-destructive">{error}</p>}
    </div>
  );
};
