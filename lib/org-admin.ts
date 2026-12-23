import { OrganisationType } from "@/app/api/type/common";

export const ORGANISATION_ADMIN_ROLE = "ORGANISATION_ADMIN";

export function resolveOrganisationId(
  currentOrganisation: string,
  organisations: OrganisationType[],
): string {
  if (currentOrganisation) {
    return currentOrganisation;
  }

  return organisations[0]?.organisationId.toString() ?? "";
}

export function getOrganisationTitle(
  organisations: OrganisationType[],
  orgId: string,
): string {
  return (
    organisations.find(
      (org) => org.organisationId.toString() === orgId.toString(),
    )?.organisationTitle ?? ""
  );
}
