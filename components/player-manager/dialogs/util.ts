import { z } from "zod";
import dayjs from "dayjs";
import { DirectoryResponse } from "@/app/api/type/player-manager";
import { SelectOption } from "@/components/common/fields/FormSelectField";
import {
  AddPlayerFormValues,
  AgencyFormValues,
  AgentFormValues,
  MovePlayerFormValues,
  RemoveFromAgentFormValues,
} from "./type";

export const addPlayerFormSchema = z.object({
  playerId: z.string().min(1, "Choose a player."),
  playerName: z.string(),
  agentId: z.string().min(1, "Choose an agent."),
  startDate: z.string().min(1, "Choose a start date."),
});

export const buildAddPlayerDefaultValues = ({
  agentId,
  playerId,
  playerName,
}: {
  agentId?: number;
  playerId?: number;
  playerName?: string;
}): AddPlayerFormValues => ({
  playerId: playerId ? String(playerId) : "",
  playerName: playerName ?? "",
  agentId: agentId ? String(agentId) : "",
  startDate: dayjs().format("YYYY-MM-DD"),
});

export const buildAgentOptions = (
  directory: DirectoryResponse | undefined,
): SelectOption[] => {
  if (!directory) return [];

  return directory.agencies.flatMap((agency) =>
    agency.agents
      .filter((agent) => !agent.endDate)
      .map((agent) => ({
        value: String(agent.id),
        label: `${agent.name}, ${agency.name}`,
      })),
  );
};

export const buildAgencyOptions = (
  directory: DirectoryResponse | undefined,
): SelectOption[] => {
  if (!directory) return [];

  return directory.agencies.map((agency) => ({
    value: String(agency.id),
    label: agency.name,
  }));
};

export const AGENCY_FORM_DEFAULT_VALUES: AgencyFormValues = {
  name: "",
  phone: "",
  email: "",
  website: "",
};

export const agencyFormSchema = z.object({
  name: z.string().min(1, "Name is required."),
  phone: z.string(),
  email: z.string(),
  website: z.string(),
});

export const buildAgentFormDefaultValues = (
  companyId?: string,
): AgentFormValues => ({
  companyId: companyId ?? "",
  firstName: "",
  lastName: "",
  position: "",
  phone: "",
  email: "",
  startDate: dayjs().format("YYYY-MM-DD"),
  endDate: "",
});

export const agentFormSchema = z.object({
  companyId: z.string().min(1, "Choose an agency."),
  firstName: z.string(),
  lastName: z.string().min(1, "Last name is required."),
  position: z.string(),
  phone: z.string(),
  email: z.string(),
  startDate: z.string(),
  endDate: z.string(),
});

export const movePlayerFormSchema = z.object({
  agentId: z.string().min(1, "Choose an agent."),
  startDate: z.string().min(1, "Choose a start date."),
});

export const buildMovePlayerDefaultValues = (): MovePlayerFormValues => ({
  agentId: "",
  startDate: dayjs().format("YYYY-MM-DD"),
});

export const removeFromAgentFormSchema = z.object({
  endDate: z.string().min(1, "Enter an end date."),
});

export const buildRemoveFromAgentDefaultValues =
  (): RemoveFromAgentFormValues => ({
    endDate: dayjs().format("YYYY-MM-DD"),
  });

export const getFieldErrors = (error: unknown): Record<string, string> => {
  const data = (error as { response?: { data?: unknown } })?.response?.data;
  if (!data || typeof data !== "object") return {};

  return Object.entries(data as Record<string, unknown>).reduce(
    (acc, [key, value]) => {
      if (Array.isArray(value) && typeof value[0] === "string") {
        acc[key] = value[0];
      } else if (typeof value === "string") {
        acc[key] = value;
      }
      return acc;
    },
    {} as Record<string, string>,
  );
};

export const getResponseStatus = (error: unknown): number | undefined =>
  (error as { response?: { status?: number } })?.response?.status;

export const getResponseCode = (error: unknown): string | undefined =>
  (error as { response?: { data?: { code?: string } } })?.response?.data
    ?.code;
