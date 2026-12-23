import { PlayerFormEntryType } from "@/app/api/type/player-profile";

const TEMPLATE_LABELS: Record<string, string> = {
  NOTE: "Note",
  BASIC_MATCH_REVIEW: "Match review",
  LIST_MANAGEMENT_NOTE: "List management note",
};

const TEMPLATE_TINTS: Record<string, "blue" | "violet" | "neutral"> = {
  NOTE: "neutral",
  BASIC_MATCH_REVIEW: "blue",
  LIST_MANAGEMENT_NOTE: "violet",
};

export const getTemplateLabel = (templateName: string): string =>
  TEMPLATE_LABELS[templateName] ?? templateName;

export const getTemplateTint = (
  templateName: string,
): "blue" | "violet" | "neutral" => TEMPLATE_TINTS[templateName] ?? "neutral";

const findFieldValue = (entry: PlayerFormEntryType, fieldName: string) =>
  entry.fields.find((field) => field.fieldName === fieldName)?.value ?? "";

export const getEntrySummary = (entry: PlayerFormEntryType) => {
  if (entry.name === "BASIC_MATCH_REVIEW") {
    return {
      title: String(findFieldValue(entry, "match_name")),
      rating: String(findFieldValue(entry, "player_match_rating")),
      body: String(findFieldValue(entry, "match_summary")),
    };
  }
  const noteField = entry.fields[0];
  return {
    title: noteField ? String(noteField.value ?? "") : "",
    rating: "",
    body: "",
  };
};
