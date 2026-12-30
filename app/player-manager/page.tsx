import { PrivateRoute } from "@/components/routes";
import PlayerManagerList from "@/components/player-manager/list/PlayerManagerList";

const PlayerManagerPage = () => {
  return (
    <PrivateRoute area="players">
      <PlayerManagerList />
    </PrivateRoute>
  );
};

export default PlayerManagerPage;
