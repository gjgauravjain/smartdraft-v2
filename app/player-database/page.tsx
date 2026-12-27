'use client';

import { PlayerDatabase } from '@/components/player-database/PlayerDatabase';
import { PrivateRoute } from '@/components/routes';

export default function PlayerDatabasePage() {
  return (
    <PrivateRoute area="players">
      <PlayerDatabase />
    </PrivateRoute>
  );
}
