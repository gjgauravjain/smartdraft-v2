import { CapabilitiesType, CapabilityArea } from "../type/capabilities";

const transformArea = (area: any): CapabilityArea => ({
  see: area?.see ?? "none",
  change: area?.change ?? "none",
});

export const transformCapabilities = (data: any): CapabilitiesType => {
  const areas = data?.areas ?? {};

  return {
    organisationId: data.organisation_id,
    isSuperAdmin: Boolean(data.is_super_admin),
    areas: {
      draft: transformArea(areas.draft),
      talent_order: transformArea(areas.talent_order),
      notes_forms: transformArea(areas.notes_forms),
      players: transformArea(areas.players),
      list_management: transformArea(areas.list_management),
      financials: transformArea(areas.financials),
      members: transformArea(areas.members),
    },
  };
};
