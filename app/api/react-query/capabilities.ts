import apiClient from "@/lib/api-client";
import { getCapabilitiesApiUrl } from "@/lib/api-constant";
import { useAuth } from "@/store/useStore";
import { useQuery } from "@tanstack/react-query";
import { transformCapabilities } from "../util/capabilities";

export const CAPABILITIES_QUERY_KEY = "capabilities";

export const useGetCapabilities = (orgId: string) => {
  const { accessToken } = useAuth();

  return useQuery({
    queryKey: [CAPABILITIES_QUERY_KEY, orgId],
    queryFn: async () => {
      const { data } = await apiClient.get(getCapabilitiesApiUrl(orgId));
      return transformCapabilities(data);
    },
    enabled: !!accessToken && !!orgId,
    staleTime: 5 * 60 * 1000,
    retry: 0,
  });
};
