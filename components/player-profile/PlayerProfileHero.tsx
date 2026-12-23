"use client";

import {
  PlayerProfileType,
  PlayerStatsSummaryType,
} from "@/app/api/type/player-profile";
import { useGetTeams } from "@/app/api/react-query/common";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Chip } from "@/components/ui/Chip";
import { cn } from "@/lib/utils";
import { ClubCrest } from "./ClubCrest";
import { HeroCareerNumbers } from "./HeroCareerNumbers";
import {
  findTeamCrest,
  getHeroBandColour,
  getHeroFacts,
  getPlayerDisplayName,
  getPlayerInitials,
  getPositionChips,
} from "./util";

type PlayerProfileHeroProps = {
  profile: PlayerProfileType;
  statsSummary: PlayerStatsSummaryType | null;
  isStatsSummaryLoading: boolean;
};

export const PlayerProfileHero = ({
  profile,
  statsSummary,
  isStatsSummaryLoading,
}: PlayerProfileHeroProps) => {
  const { data: teams = [] } = useGetTeams();
  const bandColour = getHeroBandColour(profile);
  const heroClub = profile.heroClub;

  return (
    <div className="overflow-hidden rounded-xl border border-border bg-card">
      <div
        className={cn("h-14", !bandColour && "bg-band-none")}
        style={bandColour ? { backgroundColor: bandColour } : undefined}
      />

      <div className="flex flex-col gap-4 px-4 pb-4 sm:flex-row sm:items-start sm:gap-5">
        <Avatar className="-mt-14 h-28 w-28 shrink-0 rounded-[10px] border-[3px] border-card">
          {profile.photoUrl && (
            <AvatarImage
              src={profile.photoUrl}
              alt={getPlayerDisplayName(profile)}
              className="object-cover bg-background"
            />
          )}
          <AvatarFallback className="rounded-[10px] text-xl font-bold">
            {getPlayerInitials(profile)}
          </AvatarFallback>
        </Avatar>

        <div className="min-w-0 flex-1 sm:pt-3">
          <h1 className="truncate text-xl font-bold text-foreground">
            {getPlayerDisplayName(profile)}
          </h1>

          <div className="mt-1.5 flex flex-wrap items-center gap-2 text-[12.5px] text-muted-foreground">
            {heroClub && (
              <span className="flex items-center gap-1.5">
                {!heroClub.isCurrent && <span>Last club</span>}
                <ClubCrest
                  shortName={heroClub.shortName}
                  image={findTeamCrest(teams, heroClub.shortName)}
                  size={18}
                />
                <span className="font-semibold text-foreground">
                  {heroClub.shortName}
                </span>
              </span>
            )}
            {getPositionChips(profile).map((position) => (
              <Chip key={position}>{position}</Chip>
            ))}
            {profile.contractStatusLabel && (
              <Chip>{profile.contractStatusLabel}</Chip>
            )}
          </div>

          <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[12px] text-muted-foreground">
            {getHeroFacts(profile).map((fact, index) => (
              <span
                key={`${fact.value}-${index}`}
                className="flex items-center gap-x-2"
              >
                {index > 0 && <span className="text-border">·</span>}
                <span>
                  {fact.value}
                  {fact.unit && (
                    <span className="text-muted-foreground"> {fact.unit}</span>
                  )}
                </span>
              </span>
            ))}
            {profile.juniorTeam && (
              <span className="flex items-center gap-x-2">
                <span className="text-border">·</span>
                <span>
                  <span className="text-muted-foreground">Junior club </span>
                  {profile.juniorTeam}
                </span>
              </span>
            )}
          </div>

          {profile.eligibility.length > 0 && (
            <div className="mt-2 flex flex-wrap gap-1.5">
              {profile.eligibility.map((item) => (
                <Chip key={item.shortLabel} title={item.label}>
                  {item.shortLabel}
                </Chip>
              ))}
            </div>
          )}
        </div>

        <HeroCareerNumbers
          statsSummary={statsSummary}
          isLoading={isStatsSummaryLoading}
        />
      </div>
    </div>
  );
};
