"use client";

import { PlayerProfileType, PlayerStatsSummaryType } from "@/app/api/type/player-profile";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Chip } from "@/components/ui/Chip";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import {
  getFactsLineItems,
  getHeroBandStyle,
  getPlayerDisplayName,
  getPlayerInitials,
  getPositionChips,
} from "./util";

type PlayerProfileHeroProps = {
  profile: PlayerProfileType;
  statsSummary: PlayerStatsSummaryType | null;
  isStatsSummaryLoading: boolean;
};

export function PlayerProfileHero({
  profile,
  statsSummary,
  isStatsSummaryLoading,
}: PlayerProfileHeroProps) {
  const bandStyle = getHeroBandStyle(profile);
  const clubLabel = profile.heroClub
    ? `${profile.heroClub.isCurrent ? "" : "Last club "}${profile.heroClub.shortName}`
    : null;

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-xl border border-border text-white",
        !bandStyle && "bg-muted text-foreground",
      )}
      style={bandStyle}
    >
      {bandStyle && (
        <div className="absolute inset-0 bg-gradient-to-r from-black/55 via-black/35 to-black/10" />
      )}

      <div className="relative flex flex-col gap-4 p-4.5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3.5 min-w-0">
          <Avatar className="h-18 w-18 border-2 border-white/30 sm:h-28 sm:w-28">
            {profile.photoUrl && <AvatarImage src={profile.photoUrl} alt={getPlayerDisplayName(profile)} />}
            <AvatarFallback className="text-lg font-bold sm:text-2xl">
              {getPlayerInitials(profile)}
            </AvatarFallback>
          </Avatar>

          <div className="min-w-0">
            <h1 className="truncate text-xl font-bold sm:text-2xl">
              {getPlayerDisplayName(profile)}
            </h1>
            <div className="mt-1 flex flex-wrap items-center gap-1.5 text-[12.5px] opacity-90">
              {clubLabel && <span className="font-semibold">{clubLabel}</span>}
              {profile.contractStatusLabel && (
                <>
                  <span className="opacity-60">·</span>
                  <span>{profile.contractStatusLabel}</span>
                </>
              )}
            </div>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {getPositionChips(profile).map((position) => (
                <Chip key={position} className="border-white/30 bg-white/10 text-white">
                  {position}
                </Chip>
              ))}
              {profile.eligibility.map((item) => (
                <Chip
                  key={item.shortLabel}
                  title={item.label}
                  className="border-white/30 bg-white/10 text-white"
                >
                  {item.shortLabel}
                </Chip>
              ))}
            </div>
            <p className="mt-2 text-[11.5px] opacity-80">
              {getFactsLineItems(profile).join(" · ")}
            </p>
          </div>
        </div>

        <HeroCareerNumbers
          statsSummary={statsSummary}
          isLoading={isStatsSummaryLoading}
        />
      </div>
    </div>
  );
}

function HeroCareerNumbers({
  statsSummary,
  isLoading,
}: {
  statsSummary: PlayerStatsSummaryType | null;
  isLoading: boolean;
}) {
  if (isLoading || !statsSummary) {
    return (
      <div className="flex gap-4.5">
        {["Games", "Goals", "Avg disposals"].map((label) => (
          <div key={label} className="text-center">
            <Skeleton className="mx-auto h-6 w-10 bg-white/20" />
            <p className="mt-1 text-[10.5px] opacity-80">{label}</p>
          </div>
        ))}
      </div>
    );
  }

  const stats = [
    { label: "Games", value: statsSummary.career.games },
    { label: "Goals", value: statsSummary.career.goals },
    { label: "Avg disposals", value: statsSummary.career.averageDisposals },
  ];

  return (
    <div className="flex gap-4.5 sm:gap-6">
      {stats.map((stat) => (
        <div key={stat.label} className="text-center">
          <p className="text-xl font-bold sm:text-2xl">{stat.value}</p>
          <p className="text-[10.5px] opacity-80">{stat.label}</p>
        </div>
      ))}
    </div>
  );
}
