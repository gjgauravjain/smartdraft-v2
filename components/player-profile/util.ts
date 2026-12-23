import type { CSSProperties } from "react";
import * as yup from "yup";
import { PlayerProfileType } from "@/app/api/type/player-profile";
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

export const getFactsLineItems = (profile: PlayerProfileType): string[] => {
  const items: string[] = [];
  if (profile.age !== null) items.push(`${profile.age} yrs`);
  if (profile.height) items.push(profile.height);
  if (profile.preferredFoot) items.push(profile.preferredFoot);
  if (profile.state) items.push(profile.state);
  if (profile.juniorTeam) items.push(profile.juniorTeam);
  return items;
};

export const getPositionChips = (profile: PlayerProfileType): string[] => {
  const chips = [profile.position, profile.secondaryPosition].filter(
    (value): value is string => Boolean(value),
  );
  return Array.from(new Set(chips));
};

export const getHeroBandStyle = (
  profile: PlayerProfileType,
): CSSProperties | undefined => {
  const colour = profile.heroClub?.colour;
  if (!colour) return undefined;
  return { backgroundColor: colour };
};

export const formatStatValue = (
  value: number | string | null | undefined,
  unit?: string,
): string => {
  if (value === null || value === undefined || value === "") return "-";
  return unit ? `${value}${unit}` : String(value);
};
