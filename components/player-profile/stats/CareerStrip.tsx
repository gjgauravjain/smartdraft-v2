import { PlayerCareerStats, StatPreset } from "@/app/api/type/player-profile";
import { PresetSelect } from "./PresetSelect";

type CareerStripProps = {
  career: PlayerCareerStats;
  presets: StatPreset[];
  activePositionCode: string;
  onPresetChange: (positionCode: string) => void;
};

export const CareerStrip = ({
  career,
  presets,
  activePositionCode,
  onPresetChange,
}: CareerStripProps) => {
  const stats = [
    { label: "Games", value: career.games },
    { label: "Goals", value: career.goals },
    { label: "Average disposals", value: career.averageDisposals },
    { label: "Average goals", value: career.averageGoals },
  ];

  return (
    <div className="rounded-xl border border-border bg-card p-4">
      <div className="mb-3.5 grid grid-cols-2 gap-px overflow-hidden rounded-lg bg-border sm:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-card px-3.5 py-2.5">
            <p className="text-[12px] text-muted-foreground">{stat.label}</p>
            <p className="text-xl font-bold text-foreground">{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="flex items-center gap-2">
        <span className="text-[12px] font-semibold text-muted-foreground">
          Stats preset
        </span>
        <PresetSelect
          presets={presets}
          value={activePositionCode}
          onChange={onPresetChange}
        />
      </div>
    </div>
  );
};
