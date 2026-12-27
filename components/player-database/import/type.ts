export type ImportStepId = "file" | "preview" | "confirm";

export type ImportPreviewTabId = "new" | "exact" | "potential";

export type FieldDiff = {
  field: string;
  label: string;
  currentValue: string;
  incomingValue: string;
};
