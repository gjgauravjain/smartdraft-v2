import { StatPreset } from "@/app/api/type/player-profile";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

type PresetSelectProps = {
  presets: StatPreset[];
  value: string;
  onChange: (positionCode: string) => void;
};

export const PresetSelect = ({ presets, value, onChange }: PresetSelectProps) => {
  if (!presets.length) return null;

  return (
    <Select value={value} onValueChange={onChange}>
      <SelectTrigger className="w-48">
        <SelectValue placeholder="Choose stats preset" />
      </SelectTrigger>
      <SelectContent>
        {presets.map((preset) => (
          <SelectItem key={preset.positionCode} value={preset.positionCode}>
            {preset.displayName}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
};
