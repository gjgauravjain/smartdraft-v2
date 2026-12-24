"use client";

import { LoginLoadingState } from "@/components/login/login-loading-state";
import { buildLoginUrl } from "@/components/login/util";
import { ErrorState } from "@/components/common/ErrorState";
import { NoAccess } from "@/components/common/NoAccess";
import { useCapabilities } from "@/lib/capabilities";
import { CapabilityAreaName } from "@/app/api/type/capabilities";
import { useAuth0 } from "@auth0/auth0-react";
import { useRouter } from "next/navigation";
import { useEffect, ReactNode } from "react";
import { DashboardLayout } from "../layout/DashboardLayout";

interface PrivateRouteProps {
  children: ReactNode;
  fallback?: ReactNode;
  area?: CapabilityAreaName;
  requireSuperAdmin?: boolean;
}

export function PrivateRoute({
  children,
  fallback,
  area,
  requireSuperAdmin,
}: PrivateRouteProps) {
  const { isAuthenticated, isLoading } = useAuth0();
  const router = useRouter();
  const {
    isLoading: capabilitiesLoading,
    isError: capabilitiesError,
    isSuperAdmin,
    canSee,
    refetch,
  } = useCapabilities();

  useEffect(() => {
    if (isLoading || isAuthenticated) {
      return;
    }

    const returnTo = `${window.location.pathname}${window.location.search}`;
    router.replace(buildLoginUrl(returnTo));
  }, [isLoading, isAuthenticated, router]);

  if (isLoading) {
    return fallback || <LoginLoadingState />;
  }

  if (!isAuthenticated) {
    return <LoginLoadingState />;
  }

  if (!area && !requireSuperAdmin) {
    return <DashboardLayout>{children}</DashboardLayout>;
  }

  if (capabilitiesLoading) {
    return <DashboardLayout>{null}</DashboardLayout>;
  }

  if (capabilitiesError) {
    return (
      <DashboardLayout>
        <ErrorState
          message="We couldn't load your permissions."
          onRetry={refetch}
        />
      </DashboardLayout>
    );
  }

  const allowed = requireSuperAdmin ? isSuperAdmin : canSee(area!);

  if (!allowed) {
    return (
      <DashboardLayout>
        <NoAccess />
      </DashboardLayout>
    );
  }

  return <DashboardLayout>{children}</DashboardLayout>;
}
