"use client";

import { Suspense } from "react";
import { PrivateRoute } from "@/components/routes";
import { PlayerProfile } from "@/components/player-profile/PlayerProfile";

export default function PlayerProfilePage() {
  return (
    <PrivateRoute area="players">
      <Suspense fallback={null}>
        <PlayerProfile />
      </Suspense>
    </PrivateRoute>
  );
}
