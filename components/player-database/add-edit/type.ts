export type PlayerDatabaseAddEditTabId =
  | "details"
  | "contracts"
  | "eligibility"
  | "agent"
  | "awards";

export type PlayerDetailsFormValues = {
  firstName: string;
  lastName: string;
  preferredFirstName: string;
  preferredLastName: string;
  dateOfBirth: string;
  height: string;
  state: string;
  position: string;
  secondaryPosition: string;
  preferredFoot: string;
  juniorTeam: string;
  externalId: string;
};

export type PlayerDetailsFieldName = keyof PlayerDetailsFormValues;

export type PlayerSaveError = {
  field: PlayerDetailsFieldName | null;
  message: string;
};
