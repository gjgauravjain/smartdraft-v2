"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useAppState } from "@/store/useStore";
import { useCapabilities } from "@/lib/capabilities";
import { routeUrl } from "@/lib/route-url";
import {
  useGetPlayerContracts,
  useGetPlayerProfile,
  useGetPlayerStatsSummary,
} from "@/app/api/react-query/player-profile";
import { PlayerProfileTabId } from "./type";

export const usePlayerProfileWizard = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { currentOrganisation } = useAppState();
  const { canSee, canChange } = useCapabilities();

  const playerId = searchParams.get("playerId") ?? "";
  const [activeTab, setActiveTab] = useState<PlayerProfileTabId>("overview");

  useEffect(() => {
    setActiveTab("overview");
  }, [playerId]);

  const profileQuery = useGetPlayerProfile(currentOrganisation, playerId);
  const statsSummaryQuery = useGetPlayerStatsSummary(
    currentOrganisation,
    playerId,
  );
  const contractsQuery = useGetPlayerContracts(currentOrganisation, playerId);
  const contractsForbidden =
    contractsQuery.isError &&
    (contractsQuery.error as { response?: { status?: number } })?.response
      ?.status === 403;

  const setPlayerId = (id: string) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("playerId", id);
    router.push(`${routeUrl.playerProfile}?${params.toString()}`);
  };

  const notFound =
    profileQuery.isError &&
    (profileQuery.error as { response?: { status?: number } })?.response
      ?.status === 404;

  const loadFailed = profileQuery.isError && !notFound;

  return {
    orgId: currentOrganisation,
    playerId,
    setPlayerId,
    activeTab,
    setActiveTab,
    profile: profileQuery.data ?? null,
    isProfileLoading: profileQuery.isLoading,
    notFound,
    loadFailed,
    refetchProfile: profileQuery.refetch,
    statsSummary: statsSummaryQuery.data ?? null,
    isStatsSummaryLoading: statsSummaryQuery.isLoading,
    showContractsTab: !contractsForbidden,
    canSeePlayers: canSee("players"),
    canChangePlayers: canChange("players"),
    canSeeNotesForms: canSee("notes_forms"),
    canChangeNotesForms: canChange("notes_forms"),
    canChangeListManagement: canChange("list_management"),
    canSeeTalentOrder: canSee("talent_order"),
  };
};
