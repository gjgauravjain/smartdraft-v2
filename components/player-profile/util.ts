import * as yup from "yup";
import { PlayerContractType, PlayerProfileType } from "@/app/api/type/player-profile";
import { TeamType } from "@/app/api/type/common";
import { formatDate } from "@/lib/utils";
import { PlayerProfileTabDef } from "./type";

export const editPlayerSchema = yup.object({
  firstName: yup.string().required("First name is required"),
  preferredFirstName: yup.string().default(""),
  lastName: yup.string().required("Last name is required"),
  preferredLastName: yup.string().default(""),
  dateOfBirth: yup.string().default(""),
  height: yup.string().default(""),
  position: yup.string().default(""),
  secondaryPosition: yup.string().default(""),
  state: yup.string().default(""),
  preferredFoot: yup.string().default(""),
  juniorTeam: yup.string().default(""),
  externalId: yup.string().default(""),
});

export type EditPlayerSchema = yup.InferType<typeof editPlayerSchema>;

export const PLAYER_PROFILE_TABS: PlayerProfileTabDef[] = [
  { id: "overview", label: "Overview" },
  { id: "stats", label: "Stats" },
  { id: "notes_forms", label: "Notes & Forms" },
  { id: "contracts", label: "Contracts" },
  { id: "awards", label: "Awards" },
];

export const getPlayerDisplayName = (profile: PlayerProfileType): string => {
  const first = profile.preferredFirstName || profile.firstName;
  const last = profile.preferredLastName || profile.lastName;
  return [first, last].filter(Boolean).join(" ");
};

export const getPlayerInitials = (profile: PlayerProfileType): string => {
  const name = getPlayerDisplayName(profile);
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
};

export type HeroFactItem = { value: string; unit?: string };

export const getHeroFacts = (profile: PlayerProfileType): HeroFactItem[] => {
  const items: HeroFactItem[] = [];
  if (profile.age !== null) items.push({ value: String(profile.age), unit: "years" });
  if (profile.dateOfBirth) items.push({ value: formatDate(profile.dateOfBirth, "D MMM YYYY") });
  if (profile.height) items.push({ value: profile.height, unit: "cm" });
  if (profile.preferredFoot) items.push({ value: profile.preferredFoot, unit: "foot" });
  if (profile.state) items.push({ value: profile.state });
  return items;
};

export const getPositionChips = (profile: PlayerProfileType): string[] => {
  const chips = [profile.position, profile.secondaryPosition].filter(
    (value): value is string => Boolean(value),
  );
  return Array.from(new Set(chips));
};

export const getHeroBandColour = (profile: PlayerProfileType): string | null =>
  profile.heroClub?.colour ?? null;

export const formatStatValue = (
  value: number | string | null | undefined,
  unit?: string,
): string => {
  if (value === null || value === undefined || value === "") return "-";
  return unit ? `${value}${unit}` : String(value);
};

export const findTeamCrest = (
  teams: TeamType[],
  teamShortName: string,
): string | undefined =>
  teams.find((team) => team.shortName === teamShortName)?.image;

export const formatContractSeasons = (contract: PlayerContractType): string => {
  if (contract.startSeason === contract.endSeason) return contract.startSeason;
  return `${contract.startSeason} to ${contract.endSeason}`;
};
