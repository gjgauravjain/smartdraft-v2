import { PlayerAvailabilityRound, PlayerAvailabilitySeason } from "@/app/api/type/player-profile";

export const TILE_GAP = 4;
export const DIVIDER_GAP = 12;
export const COLUMN_LABELS = [0, 5, 10, 15, 20, 25];

export const getRoundStatusLabel = (status: PlayerAvailabilityRound["status"]) => {
  if (status === "played") return "Played";
  return "Missed";
};

export const getRoundNumber = (round: PlayerAvailabilityRound) => {
  const value = Number(round.round);
  return Number.isNaN(value) ? 0 : value;
};

export const countHomeRounds = (season: PlayerAvailabilitySeason) => {
  const homeRounds = season.rounds.filter((round) => !round.isFinal);
  if (!homeRounds.length) return 0;
  return Math.max(...homeRounds.map(getRoundNumber)) + 1;
};

export const countFinalsRounds = (season: PlayerAvailabilitySeason) =>
  season.rounds.filter((round) => round.isFinal).length;

export const getGridTemplateColumns = (
  homeColumnCount: number,
  finalsColumnCount: number,
  tileSize: number,
) => {
  const homeTemplate = `repeat(${homeColumnCount}, ${tileSize}px)`;
  const finalsTemplate =
    finalsColumnCount > 0
      ? ` ${DIVIDER_GAP}px repeat(${finalsColumnCount}, ${tileSize}px)`
      : "";
  return homeTemplate + finalsTemplate;
};

export const getFluidGridTemplateColumns = (
  homeColumnCount: number,
  finalsColumnCount: number,
) => {
  const homeTemplate = `repeat(${homeColumnCount}, minmax(0, 1fr))`;
  const finalsTemplate =
    finalsColumnCount > 0
      ? ` ${DIVIDER_GAP}px repeat(${finalsColumnCount}, minmax(0, 1fr))`
      : "";
  return homeTemplate + finalsTemplate;
};
