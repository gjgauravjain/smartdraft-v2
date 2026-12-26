import { PlayerAvailabilityRound } from "@/app/api/type/player-profile";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";
import { getRoundStatusLabel } from "./util";

type RoundTileProps = {
  round: PlayerAvailabilityRound;
  column: number;
  tileSize: number;
  fluid?: boolean;
};

export const RoundTile = ({ round, column, tileSize, fluid }: RoundTileProps) => {
  const isBye = round.status === "no_game";

  const tile = (
    <span
      style={
        fluid
          ? { gridColumn: column, height: tileSize }
          : { gridColumn: column, width: tileSize, height: tileSize }
      }
      className={cn(
        "rounded-sm",
        fluid && "w-full",
        round.status === "played" && "bg-avail-played",
        round.status === "missed" && "bg-border",
        isBye && "bg-transparent",
      )}
    />
  );

  return (
    <Tooltip>
      <TooltipTrigger asChild>{tile}</TooltipTrigger>
      <TooltipContent>
        {isBye
          ? "Bye"
          : `${round.roundName} V ${round.opponent} : ${getRoundStatusLabel(round.status)}`}
      </TooltipContent>
    </Tooltip>
  );
};
