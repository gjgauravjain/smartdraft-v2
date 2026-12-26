import { PlayerAvailabilitySeason } from "@/app/api/type/player-profile";

type SeasonLabelProps = {
  season: PlayerAvailabilitySeason;
  crest: string | undefined;
  rowHeight: number;
};

export const SeasonLabel = ({ season, crest, rowHeight }: SeasonLabelProps) => {
  return (
    <div
      style={{ height: rowHeight }}
      className="flex items-center gap-1.5 truncate text-[12px] font-semibold text-foreground"
    >
      {season.season}
      {crest ? (
        <img
          src={crest}
          alt={season.teamShortName}
          className="h-4 w-4 shrink-0 rounded-full object-contain"
        />
      ) : (
        <span className="truncate text-muted-foreground">
          {season.teamShortName}
        </span>
      )}
    </div>
  );
};
