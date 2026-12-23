import { PlayerStatsSummaryType } from "@/app/api/type/player-profile";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

type HeroCareerNumbersProps = {
  statsSummary: PlayerStatsSummaryType | null;
  isLoading: boolean;
};

export const HeroCareerNumbers = ({
  statsSummary,
  isLoading,
}: HeroCareerNumbersProps) => {
  if (isLoading || !statsSummary) {
    return (
      <div className="flex sm:mt-3 sm:self-center">
        {["Games", "Goals", "Average disposals"].map((label, index) => (
          <div
            key={label}
            className={cn(
              "px-5.5 text-center first:pl-0 sm:border-l sm:border-border",
              index === 0 && "sm:border-l-0",
            )}
          >
            <Skeleton className="mx-auto h-6 w-10" />
            <p className="mt-0.5 text-[11px] text-muted-foreground">{label}</p>
          </div>
        ))}
      </div>
    );
  }

  const stats = [
    { label: "Games", value: statsSummary.career.games },
    { label: "Goals", value: statsSummary.career.goals },
    { label: "Average disposals", value: statsSummary.career.averageDisposals },
  ];

  return (
    <div className="flex sm:mt-3 sm:self-center">
      {stats.map((stat, index) => (
        <div
          key={stat.label}
          className={cn(
            "px-5.5 text-center first:pl-0 sm:border-l sm:border-border",
            index === 0 && "sm:border-l-0",
          )}
        >
          <p className="text-xl font-bold text-foreground">{stat.value}</p>
          <p className="mt-0.5 text-[11px] text-muted-foreground">
            {stat.label}
          </p>
        </div>
      ))}
    </div>
  );
};
