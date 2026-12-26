export type PlayerProfileTabId =
  | "overview"
  | "stats"
  | "notes_forms"
  | "contracts"
  | "awards";

export type PlayerProfileTabDef = {
  id: PlayerProfileTabId;
  label: string;
};
