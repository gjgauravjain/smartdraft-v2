import {
  PlayerDatabaseOptions,
  PlayerDatabaseRow,
} from "@/app/api/type/player-database";
import { TeamType } from "@/app/api/type/common";
import { findTeamCrest } from "@/components/player-profile/util";
import { routeUrl } from "@/lib/route-url";
import { cn } from "@/lib/utils";
import { useRouter } from "next/navigation";
import { ClubCell } from "./ClubCell";
import { EligibilityCell } from "./EligibilityCell";
import { PlayerRowMenu } from "./PlayerRowMenu";
import { PositionCell } from "./PositionCell";
import { SortableHeaderCell } from "./SortableHeaderCell";
import { PlayerDatabaseColumnKey } from "./type";
import { PLAYER_DATABASE_COLUMNS, formatDateOfBirth } from "./util";

type PlayerDatabaseTableProps = {
  rows: PlayerDatabaseRow[];
  columns: PlayerDatabaseColumnKey[];
  options: PlayerDatabaseOptions;
  teams: TeamType[];
  sort: string;
  onSortChange: (sortKey: string) => void;
  canChange: boolean;
  onPositionChange: (
    row: PlayerDatabaseRow,
    field: "position" | "secondary_position",
    value: string,
  ) => Promise<boolean>;
  onDelete: (row: PlayerDatabaseRow) => void;
};

const renderCellValue = (
  key: PlayerDatabaseColumnKey,
  row: PlayerDatabaseRow,
  options: PlayerDatabaseOptions,
  teams: TeamType[],
  canChange: boolean,
  onPositionChange: PlayerDatabaseTableProps["onPositionChange"],
) => {
  if (key === "club") {
    return (
      <ClubCell
        row={row}
        crestImage={
          row.currentClub
            ? findTeamCrest(teams, row.currentClub.shortName)
            : undefined
        }
      />
    );
  }
  if (key === "contract") {
    return row.contractEndSeason ?? (
      <span className="text-muted-foreground">-</span>
    );
  }
  if (key === "position") {
    return (
      <PositionCell
        row={row}
        field="position"
        options={options}
        canChange={canChange}
        onChange={onPositionChange}
      />
    );
  }
  if (key === "secondaryPosition") {
    return (
      <PositionCell
        row={row}
        field="secondary_position"
        options={options}
        canChange={canChange}
        onChange={onPositionChange}
      />
    );
  }
  if (key === "eligibility") {
    return <EligibilityCell row={row} />;
  }
  if (key === "age") {
    return row.age ?? <span className="text-muted-foreground">-</span>;
  }
  if (key === "height") {
    return row.height ? (
      `${row.height}cm`
    ) : (
      <span className="text-muted-foreground">-</span>
    );
  }
  if (key === "agent") {
    return row.agentName || <span className="text-muted-foreground">-</span>;
  }
  if (key === "company") {
    return (
      row.agentCompany || <span className="text-muted-foreground">-</span>
    );
  }
  if (key === "juniorTeam") {
    return row.juniorTeam || <span className="text-muted-foreground">-</span>;
  }
  return formatDateOfBirth(row.dateOfBirth);
};

export const PlayerDatabaseTable = ({
  rows,
  columns,
  options,
  teams,
  sort,
  onSortChange,
  canChange,
  onPositionChange,
  onDelete,
}: PlayerDatabaseTableProps) => {
  const router = useRouter();
  const visibleColumns = PLAYER_DATABASE_COLUMNS.filter((c) =>
    columns.includes(c.key),
  );

  const gridTemplateColumns = [
    "1.6fr",
    ...visibleColumns.map((c) => c.width),
    "40px",
  ].join(" ");

  const goToProfile = (row: PlayerDatabaseRow) =>
    router.push(`${routeUrl.playerProfile}?playerId=${row.id}`);

  return (
    <div className="overflow-x-auto">
      <div className="min-w-full" style={{ display: "grid", gridTemplateColumns }}>
        <div className="contents">
          <SortableHeaderCell label="Name" sortKey="name" sort={sort} onSortChange={onSortChange} />
          {visibleColumns.map((column) => (
            <SortableHeaderCell
              key={column.key}
              label={column.label}
              sortKey={column.sortKey}
              sort={sort}
              onSortChange={onSortChange}
              align={column.numeric ? "right" : "left"}
            />
          ))}
          <div className="bg-table-header" />
        </div>

        {rows.map((row) => (
          <div
            key={row.id}
            className="contents cursor-pointer text-sm"
            onClick={() => goToProfile(row)}
          >
            <div className="flex items-center border-t border-border px-3.5 py-2.5 font-medium text-foreground">
              {row.displayName}
            </div>
            {visibleColumns.map((column) => (
              <div
                key={column.key}
                className={cn(
                  "flex items-center border-t border-border px-3.5 py-2.5 text-[13px] text-foreground",
                  column.numeric && "justify-end",
                )}
                onClick={(event) => {
                  if (column.key === "position" || column.key === "secondaryPosition") {
                    event.stopPropagation();
                  }
                }}
              >
                {renderCellValue(
                  column.key,
                  row,
                  options,
                  teams,
                  canChange,
                  onPositionChange,
                )}
              </div>
            ))}
            <div className="flex items-center justify-center border-t border-border px-1.5 py-2.5">
              <PlayerRowMenu
                row={row}
                canChange={canChange}
                onViewProfile={goToProfile}
                onEdit={(target) =>
                  router.push(`${routeUrl.playerDatabaseEdit}?playerId=${target.id}`)
                }
                onDelete={onDelete}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
