import { PlayerAvailabilitySeason } from "@/app/api/type/player-profile";
import { cn } from "@/lib/utils";

type PlayingHistoryGridProps = {
  availability: PlayerAvailabilitySeason[];
};

export function PlayingHistoryGrid({ availability }: PlayingHistoryGridProps) {
  if (!availability.length) {
    return (
      <p className="text-[12.5px] text-muted-foreground">No match stats</p>
    );
  }

  return (
    <div className="flex flex-col gap-3">
      {availability.map((season) => {
        const homeRounds = season.rounds.filter((round) => !round.isFinal);
        const finalRounds = season.rounds.filter((round) => round.isFinal);

        return (
          <div key={`${season.season}-${season.teamShortName}`} className="flex flex-col gap-1.5">
            <div className="flex items-center justify-between text-[12px]">
              <span className="font-semibold text-foreground">
                {season.season} · {season.teamShortName}
              </span>
              <span className="tabular-nums text-muted-foreground">
                {season.gamesPlayed} of {season.teamGamesPlayed} ({season.pct}%)
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-1">
              {homeRounds.map((round) => (
                <RoundTile key={round.round} round={round} />
              ))}
              {finalRounds.length > 0 && (
                <>
                  <span className="mx-1 h-4 w-px bg-border" />
                  {finalRounds.map((round) => (
                    <RoundTile key={round.round} round={round} />
                  ))}
                </>
              )}
            </div>
          </div>
        );
      })}

      <div className="mt-1 flex items-center gap-4 text-[11px] text-muted-foreground">
        <span className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-sm bg-foreground" /> Played
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-sm bg-muted" /> Missed
        </span>
      </div>
    </div>
  );
}

function RoundTile({
  round,
}: {
  round: { round: string; roundName: string; opponent: string; status: string };
}) {
  return (
    <span
      title={`${round.roundName} vs ${round.opponent}`}
      className={cn(
        "h-4 w-4 rounded-sm",
        round.status === "played" && "bg-foreground",
        round.status === "missed" && "bg-muted",
        round.status === "no_game" && "bg-transparent",
      )}
    />
  );
}
