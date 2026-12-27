"use client";

import { PlayerDatabaseRow } from "@/app/api/type/player-database";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { MoreVertical } from "lucide-react";

type PlayerRowMenuProps = {
  row: PlayerDatabaseRow;
  canChange: boolean;
  onViewProfile: (row: PlayerDatabaseRow) => void;
  onEdit: (row: PlayerDatabaseRow) => void;
  onDelete: (row: PlayerDatabaseRow) => void;
  onEditPosition?: (row: PlayerDatabaseRow) => void;
  onEditSecondaryPosition?: (row: PlayerDatabaseRow) => void;
};

export const PlayerRowMenu = ({
  row,
  canChange,
  onViewProfile,
  onEdit,
  onDelete,
  onEditPosition,
  onEditSecondaryPosition,
}: PlayerRowMenuProps) => {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          aria-label="Player actions"
          className="flex h-7 w-7 items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground"
          onClick={(event) => event.stopPropagation()}
        >
          <MoreVertical className="h-4 w-4" />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" onClick={(event) => event.stopPropagation()}>
        <DropdownMenuItem onClick={() => onViewProfile(row)}>
          View profile
        </DropdownMenuItem>
        {canChange && onEditPosition && (
          <DropdownMenuItem onClick={() => onEditPosition(row)}>
            Edit position
          </DropdownMenuItem>
        )}
        {canChange && onEditSecondaryPosition && (
          <DropdownMenuItem onClick={() => onEditSecondaryPosition(row)}>
            Edit secondary position
          </DropdownMenuItem>
        )}
        {canChange && (
          <>
            <DropdownMenuItem onClick={() => onEdit(row)}>
              Edit player
            </DropdownMenuItem>
            <DropdownMenuItem
              className="text-destructive focus:text-destructive"
              onClick={() => onDelete(row)}
            >
              Delete player
            </DropdownMenuItem>
          </>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
