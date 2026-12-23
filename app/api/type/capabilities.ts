export type CapabilityLevel = "none" | "own" | "all";

export type CapabilityAreaName =
  | "draft"
  | "talent_order"
  | "notes_forms"
  | "players"
  | "list_management"
  | "financials"
  | "members";

export type CapabilityArea = {
  see: CapabilityLevel;
  change: CapabilityLevel;
};

export type CapabilitiesType = {
  organisationId: number;
  isSuperAdmin: boolean;
  areas: Record<CapabilityAreaName, CapabilityArea>;
};
