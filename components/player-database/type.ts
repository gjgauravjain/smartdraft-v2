export type PlayerDatabaseColumnKey =
  | "club"
  | "contract"
  | "position"
  | "secondaryPosition"
  | "eligibility"
  | "age"
  | "height"
  | "agent"
  | "company"
  | "juniorTeam"
  | "dateOfBirth";

export type PlayerDatabaseColumnDef = {
  key: PlayerDatabaseColumnKey;
  label: string;
  width: string;
  defaultVisible: boolean;
  sortKey?: string;
  numeric?: boolean;
};
