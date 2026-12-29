"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRightLeft, MoreVertical, UserMinus, UserRound } from "lucide-react";
import { routeUrl } from "@/lib/route-url";
import { useIsMobile } from "@/hooks/use-mobile";
import { BottomSheet } from "@/components/common/BottomSheet";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ClubViewPlayerRow } from "./type";

type PlayerRowMenuProps = {
  player: ClubViewPlayerRow;
  canManage: boolean;
  onMove: () => void;
  onRemove: () => void;
};

export const PlayerRowMenu = ({
  player,
  canManage,
  onMove,
  onRemove,
}: PlayerRowMenuProps) => {
  const isMobile = useIsMobile();
  const [sheetOpen, setSheetOpen] = useState(false);
  const profileHref = `${routeUrl.playerProfile}?playerId=${player.playerId}`;

  if (isMobile) {
    return (
      <>
        <button
          type="button"
          aria-label={`${player.playerName} menu`}
          onClick={() => setSheetOpen(true)}
          className="flex h-11 w-11 items-center justify-center rounded-md text-muted-foreground"
        >
          <MoreVertical className="h-4 w-4" />
        </button>
        <BottomSheet
          open={sheetOpen}
          onClose={() => setSheetOpen(false)}
          title={player.playerName}
        >
          <div className="flex flex-col gap-1 px-1 pb-2">
            {canManage && (
              <>
                <button
                  type="button"
                  onClick={() => {
                    setSheetOpen(false);
                    onMove();
                  }}
                  className="flex h-11 items-center gap-3 rounded-md px-2 text-left text-sm font-semibold text-foreground hover:bg-secondary"
                >
                  <ArrowRightLeft className="h-4 w-4" />
                  Move to another agent
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setSheetOpen(false);
                    onRemove();
                  }}
                  className="flex h-11 items-center gap-3 rounded-md px-2 text-left text-sm font-semibold text-foreground hover:bg-secondary"
                >
                  <UserMinus className="h-4 w-4" />
                  Remove from agent
                </button>
              </>
            )}
            <Link
              href={profileHref}
              className="flex h-11 items-center gap-3 rounded-md px-2 text-left text-sm font-semibold text-foreground hover:bg-secondary"
            >
              <UserRound className="h-4 w-4" />
              Open player profile
            </Link>
          </div>
        </BottomSheet>
      </>
    );
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          type="button"
          aria-label={`${player.playerName} menu`}
          className="flex h-7 w-7 items-center justify-center rounded-md text-muted-foreground hover:bg-secondary hover:text-foreground"
        >
          <MoreVertical className="h-3.5 w-3.5" />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        {canManage && (
          <>
            <DropdownMenuItem onClick={onMove}>
              Move to another agent
            </DropdownMenuItem>
            <DropdownMenuItem onClick={onRemove}>
              Remove from agent
            </DropdownMenuItem>
            <DropdownMenuSeparator />
          </>
        )}
        <DropdownMenuItem asChild>
          <Link href={profileHref}>Open player profile</Link>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
