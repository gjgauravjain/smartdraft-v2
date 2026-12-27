import * as yup from "yup";
import { PlayerDatabaseDetails } from "@/app/api/type/player-database";
import {
  PlayerDetailsFieldName,
  PlayerDetailsFormValues,
  PlayerSaveError,
} from "./type";

export const DETAILS_SCHEMA = yup.object({
  firstName: yup.string().required("This field is required."),
  lastName: yup.string().required("This field is required."),
  preferredFirstName: yup.string().default(""),
  preferredLastName: yup.string().default(""),
  dateOfBirth: yup.string().default(""),
  height: yup.string().default(""),
  state: yup.string().default(""),
  position: yup.string().default("Unknown"),
  secondaryPosition: yup.string().default(""),
  preferredFoot: yup.string().default(""),
  juniorTeam: yup.string().default(""),
  externalId: yup.string().default(""),
});

export const toDetailsFormValues = (
  details: PlayerDatabaseDetails | null,
): PlayerDetailsFormValues => ({
  firstName: details?.firstName ?? "",
  lastName: details?.lastName ?? "",
  preferredFirstName: details?.preferredFirstName ?? "",
  preferredLastName: details?.preferredLastName ?? "",
  dateOfBirth: details?.dateOfBirth ?? "",
  height: details?.height ? String(details.height) : "",
  state: details?.state ?? "",
  position: details?.position ?? "Unknown",
  secondaryPosition: details?.secondaryPosition ?? "",
  preferredFoot: details?.preferredFoot ?? "",
  juniorTeam: details?.juniorTeam ?? "",
  externalId: details?.externalId ?? "",
});

const FIELD_TO_API_KEY: Record<PlayerDetailsFieldName, string> = {
  firstName: "first_name",
  lastName: "last_name",
  preferredFirstName: "preferred_first_name",
  preferredLastName: "preferred_last_name",
  dateOfBirth: "date_of_birth",
  height: "height",
  state: "state",
  position: "position",
  secondaryPosition: "secondary_position",
  preferredFoot: "preferred_foot",
  juniorTeam: "junior_team",
  externalId: "external_id",
};

const NUMERIC_FIELDS: PlayerDetailsFieldName[] = ["height"];

const toApiValue = (field: PlayerDetailsFieldName, value: string) => {
  if (!value) return null;
  if (NUMERIC_FIELDS.includes(field)) {
    const parsed = Number(value);
    return Number.isNaN(parsed) ? null : parsed;
  }
  return value;
};

export const buildCreatePlayerPayload = (
  values: PlayerDetailsFormValues,
): Record<string, unknown> => {
  const body: Record<string, unknown> = {};
  (Object.keys(FIELD_TO_API_KEY) as PlayerDetailsFieldName[]).forEach((field) => {
    const value = values[field];
    if (!value) return;
    body[FIELD_TO_API_KEY[field]] = toApiValue(field, value);
  });
  return body;
};

export const buildUpdatePlayerPayload = (
  values: PlayerDetailsFormValues,
  original: PlayerDetailsFormValues,
): Record<string, unknown> => {
  const body: Record<string, unknown> = {};
  (Object.keys(FIELD_TO_API_KEY) as PlayerDetailsFieldName[]).forEach((field) => {
    if (values[field] === original[field]) return;

    if (field === "firstName" || field === "lastName") {
      if (values[field]) body[FIELD_TO_API_KEY[field]] = values[field];
      return;
    }

    body[FIELD_TO_API_KEY[field]] = toApiValue(field, values[field]);
  });
  return body;
};

const SPECIAL_ERROR_FIELDS: Record<string, PlayerDetailsFieldName> = {
  DUPLICATE_EXTERNAL_ID: "externalId",
  INVALID_POSITION: "position",
  INVALID_STATE: "state",
  INVALID_FOOT: "preferredFoot",
};

export const mapPlayerSaveError = (error: unknown): PlayerSaveError => {
  const fallback = "Could not save this player.";
  const data = (error as { response?: { data?: unknown } })?.response?.data;

  if (!data || typeof data !== "object") {
    return { field: null, message: fallback };
  }

  const payload = data as Record<string, unknown>;

  const code = payload.code;
  if (typeof code === "string" && SPECIAL_ERROR_FIELDS[code]) {
    const message =
      typeof payload.message === "string" ? payload.message : fallback;
    return { field: SPECIAL_ERROR_FIELDS[code], message };
  }

  const matchedField = (
    Object.keys(FIELD_TO_API_KEY) as PlayerDetailsFieldName[]
  ).find((field) => payload[FIELD_TO_API_KEY[field]]);

  if (matchedField) {
    const fieldErrors = payload[FIELD_TO_API_KEY[matchedField]];
    const message = Array.isArray(fieldErrors)
      ? String(fieldErrors[0])
      : String(fieldErrors);
    return { field: matchedField, message };
  }

  if (typeof payload.message === "string") {
    return { field: null, message: payload.message };
  }

  return { field: null, message: fallback };
};
