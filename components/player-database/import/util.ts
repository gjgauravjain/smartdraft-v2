import {
  PlayerImportCurrentData,
  PlayerImportMatchIncomingData,
  PlayerImportMergeField,
} from "@/app/api/type/player-import";
import { FieldDiff } from "./type";

export const MERGE_FIELD_LABELS: Record<PlayerImportMergeField, string> = {
  firstName: "First name",
  lastName: "Last name",
  dateOfBirth: "Date of birth",
  externalId: "Champion Data ID",
  height: "Height",
  weight: "Weight",
  juniorTeam: "Junior club",
};

const toDisplayValue = (value: unknown): string => {
  if (value === null || value === undefined || value === "") return "-";
  return String(value);
};

export const getFieldDiffs = (
  current: PlayerImportCurrentData,
  incoming: PlayerImportMatchIncomingData,
): FieldDiff[] => {
  const pairs: { field: PlayerImportMergeField; currentValue: unknown; incomingValue: unknown }[] = [
    { field: "firstName", currentValue: current.firstName, incomingValue: incoming.firstName },
    { field: "lastName", currentValue: current.lastName, incomingValue: incoming.surname },
    { field: "dateOfBirth", currentValue: current.dateOfBirth, incomingValue: incoming.dateOfBirth },
    { field: "externalId", currentValue: current.externalId, incomingValue: incoming.providerId },
    { field: "height", currentValue: current.height, incomingValue: incoming.heightInCm },
    { field: "weight", currentValue: current.weight, incomingValue: incoming.weightInKg },
    { field: "juniorTeam", currentValue: current.juniorTeam, incomingValue: incoming.juniorTeam },
  ];

  return pairs
    .filter((pair) => String(pair.currentValue ?? "") !== String(pair.incomingValue ?? ""))
    .map((pair) => ({
      field: pair.field,
      label: MERGE_FIELD_LABELS[pair.field],
      currentValue: toDisplayValue(pair.currentValue),
      incomingValue: toDisplayValue(pair.incomingValue),
    }));
};

export const formatFileSize = (bytes: number): string => {
  if (!bytes) return "0 KB";
  const kb = bytes / 1024;
  if (kb < 1024) return `${Math.round(kb)} KB`;
  return `${(kb / 1024).toFixed(1)} MB`;
};

export const formatImportDate = (value: string): string => {
  if (!value) return "-";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString("en-AU", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};
