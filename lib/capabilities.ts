import { CapabilityAreaName } from "@/app/api/type/capabilities";
import { useGetCapabilities } from "@/app/api/react-query/capabilities";
import { useAppState } from "@/store/useStore";

export function useCapabilities() {
  const { currentOrganisation } = useAppState();
  const { data, isLoading, isError, refetch } =
    useGetCapabilities(currentOrganisation);

  const isReady = !isLoading && !isError && !!data;

  const canSee = (area: CapabilityAreaName): boolean =>
    isReady && data!.areas[area].see !== "none";

  const canChange = (area: CapabilityAreaName): boolean =>
    isReady && data!.areas[area].change !== "none";

  return {
    capabilities: data ?? null,
    isLoading: !isReady && !isError,
    isError,
    isSuperAdmin: isReady && data!.isSuperAdmin,
    canSee,
    canChange,
    refetch,
  };
}
