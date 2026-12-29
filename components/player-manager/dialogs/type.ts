import { PreviousAgentAction } from "@/app/api/type/player-manager";

export type AddPlayerFormValues = {
  playerId: string;
  playerName: string;
  agentId: string;
  startDate: string;
};

export type AskOption = {
  action: PreviousAgentAction;
  label: string;
  description: string;
};

export type AskState = {
  heading: string;
  options: AskOption[];
  pick: PreviousAgentAction | null;
} | null;

export type AddPlayerDialogMode = "addPlayerToAgent" | "addAgentForPlayer";

export type AddPlayerDialogTarget = {
  mode: AddPlayerDialogMode;
  agentId?: number;
  agentName?: string;
  playerId?: number;
  playerName?: string;
};

export type AgencyFormValues = {
  name: string;
  phone: string;
  email: string;
  website: string;
};

export type AgentFormValues = {
  companyId: string;
  firstName: string;
  lastName: string;
  position: string;
  phone: string;
  email: string;
  startDate: string;
  endDate: string;
};

export type MovePlayerFormValues = {
  agentId: string;
  startDate: string;
};

export type MovePlayerTarget = {
  allocationId: number;
  playerId: number;
  playerName: string;
  currentAgentId: number;
} | null;

export type RemoveFromAgentFormValues = {
  endDate: string;
};

export type RemoveFromAgentTarget = {
  allocationId: number;
  playerId: number;
  playerName: string;
  agentId: number;
  agentLabel: string;
  startDate: string | null;
} | null;

export type MoveSelectedPlayersTarget = {
  agentId: number;
  agentName: string;
  players: { allocationId: number; playerName: string }[];
} | null;
