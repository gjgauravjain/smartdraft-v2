import { PlayerDatabaseRow } from "@/app/api/type/player-database";
import { ClubCrest } from "@/components/player-profile/ClubCrest";

type ClubCellProps = {
  row: PlayerDatabaseRow;
  crestImage: string | undefined;
};

export const ClubCell = ({ row, crestImage }: ClubCellProps) => {
  if (!row.currentClub) {
    return <span className="text-muted-foreground">-</span>;
  }

  return (
    <span className="flex items-center gap-1.5 text-[13px] text-foreground">
      <ClubCrest shortName={row.currentClub.shortName} image={crestImage} size={16} />
      {row.currentClub.shortName}
    </span>
  );
};
