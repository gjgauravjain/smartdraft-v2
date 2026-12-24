import { PlayerAvailabilitySeason } from "@/app/api/type/player-profile";
import { RoundTile } from "./RoundTile";
import { getRoundNumber, TILE_GAP } from "./util";

type SeasonTilesProps = {
  season: PlayerAvailabilitySeason;
  gridTemplateColumns: string;
  homeColumnCount: number;
  tileSize: number;
  rowHeight: number;
  fluid?: boolean;
};

export const SeasonTiles = ({
  season,
  gridTemplateColumns,
  homeColumnCount,
  tileSize,
  rowHeight,
  fluid,
}: SeasonTilesProps) => {
  const homeRounds = season.rounds.filter((round) => !round.isFinal);
  const finalRounds = season.rounds.filter((round) => round.isFinal);

  return (
    <div
      style={{ height: rowHeight, gridTemplateColumns, columnGap: TILE_GAP }}
      className="grid items-center"
    >
      {homeRounds.map((round) => (
        <RoundTile
          key={round.round}
          round={round}
          column={getRoundNumber(round) + 1}
          tileSize={tileSize}
          fluid={fluid}
        />
      ))}
      {finalRounds.map((round, index) => (
        <RoundTile
          key={round.round}
          round={round}
          column={homeColumnCount + 2 + index}
          tileSize={tileSize}
          fluid={fluid}
        />
      ))}
    </div>
  );
};
