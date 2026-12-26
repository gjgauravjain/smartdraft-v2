export const AvailabilityKey = () => (
  <div className="flex items-center gap-4 text-[11px] text-muted-foreground">
    <span className="flex items-center gap-1.5">
      <span className="h-2.5 w-2.5 rounded-sm bg-avail-played" /> Played
    </span>
    <span className="flex items-center gap-1.5">
      <span className="h-2.5 w-2.5 rounded-sm bg-border" /> Missed
    </span>
  </div>
);
