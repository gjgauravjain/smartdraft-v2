"use client";

import { useEffect, useMemo } from "react";
import { usePathname } from "next/navigation";
import {
  getSideMenuOptions,
  getOrgAdminMenuItem,
  getSuperadminMenuOptions,
} from "@/lib/sidebar-config";
import { useCapabilities } from "@/lib/capabilities";
import { useStore } from "@/store/useStore";
import { useGetTeams } from "@/app/api/react-query/common";

export function useAppSidebarWizard() {
  const pathname = usePathname();
  const {
    selectedTeam,
    setSelectedTeam,
    setIsSideBarOpen,
    isSideBarOpen,
    currentOrganisation,
    setCurrentOrganisation,
  } = useStore();
  const { user } = useStore();
  const { canSee, isSuperAdmin } = useCapabilities();

  const sidebarBadges = useMemo<Record<string, string>>(
    () => ({
      tradeOffers: "3",
    }),
    [],
  );

  const { data } = useGetTeams();

  useEffect(() => {
    if (data && data.length > 0) {
      const defaultTeam = data.find(
        (team) => team.id.toString() === user?.teamId.toString(),
      );
      if (defaultTeam) {
        setSelectedTeam(defaultTeam);
        return;
      }
      setSelectedTeam(data[0]);
    }
  }, [data, user]);

  const menuSections = useMemo(
    () =>
      getSideMenuOptions(sidebarBadges)
        .map((section) => ({
          ...section,
          subMenu: section.subMenu.filter((item) =>
            item.area ? canSee(item.area) : item.toShow === true,
          ),
        }))
        .filter((section) => !section.hide && section.subMenu.length > 0),
    [sidebarBadges, canSee],
  );

  const orgAdminItem = useMemo(() => getOrgAdminMenuItem(), []);

  const showOrgAdmin = useMemo(() => canSee("members"), [canSee]);

  const superadminItems = useMemo(
    () => getSuperadminMenuOptions(isSuperAdmin),
    [isSuperAdmin],
  );

  const isActiveLink = (url: string) => {
    return pathname === url;
  };

  const getVisibleMenuItems = (sectionId: string) => {
    const section = menuSections.find((s) => s.id === sectionId);
    if (!section) return [];

    return section.subMenu;
  };

  return {
    menuSections,
    orgAdminItem,
    showOrgAdmin,
    superadminItems,
    isActiveLink,
    getVisibleMenuItems,
    setSelectedTeam,
    selectedTeam,
    teams: data || [],
    setIsSideBarOpen,
    isSideBarOpen,
    user,
    organisations: user?.organisations || [],
    currentOrganisation,
    setCurrentOrganisation,
  };
}
