import { PlayerCareerStats } from "@/app/api/type/player-profile";

type CareerStripProps = {
  career: PlayerCareerStats;
};

export function CareerStrip({ career }: CareerStripProps) {
  const stats = [
    { label: "Games", value: career.games },
    { label: "Goals", value: career.goals },
    { label: "Avg goals", value: career.averageGoals },
    { label: "Avg disposals", value: career.averageDisposals },
  ];

  return (
    <div className="flex flex-wrap gap-6 rounded-xl border border-border bg-card p-4">
      {stats.map((stat) => (
        <div key={stat.label} className="text-center">
          <p className="text-xl font-bold text-foreground">{stat.value}</p>
          <p className="text-[11px] text-muted-foreground">{stat.label}</p>
        </div>
      ))}
    </div>
  );
}
