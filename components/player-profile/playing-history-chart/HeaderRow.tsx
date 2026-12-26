import { COLUMN_LABELS, TILE_GAP } from "./util";

type HeaderRowProps = {
  homeColumnCount: number;
  gridTemplateColumns: string;
  showFinals: boolean;
  rowHeight: number;
};

export const HeaderRow = ({
  homeColumnCount,
  gridTemplateColumns,
  showFinals,
  rowHeight,
}: HeaderRowProps) => {
  const labels = COLUMN_LABELS.filter((value) => value <= homeColumnCount - 1);

  return (
    <div
      style={{ height: rowHeight, gridTemplateColumns, columnGap: TILE_GAP }}
      className="grid items-center text-[11px] text-muted-foreground"
    >
      {labels.map((value) => (
        <span key={value} style={{ gridColumn: value + 1 }} className="text-center">
          {value === 0 ? "OR" : value}
        </span>
      ))}
      {showFinals && (
        <span
          style={{ gridColumn: homeColumnCount + 2 }}
          className="whitespace-nowrap"
        >
          Finals
        </span>
      )}
    </div>
  );
};
