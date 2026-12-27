import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

type PlayerDatabasePagerProps = {
  page: number;
  pageSize: number;
  pageSizeOptions: number[];
  total: number;
  rowCount: number;
  onPageChange: (page: number) => void;
  onPageSizeChange: (size: number) => void;
};

export const PlayerDatabasePager = ({
  page,
  pageSize,
  pageSizeOptions,
  total,
  rowCount,
  onPageChange,
  onPageSizeChange,
}: PlayerDatabasePagerProps) => {
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const start = (page - 1) * pageSize + 1;
  const end = Math.min(page * pageSize, total);

  if (!rowCount) return null;

  return (
    <div className="flex flex-wrap items-center gap-3 border-t border-border px-4 py-2.5 text-[12.5px] text-muted-foreground">
      <span>
        {start}-{end} of {total.toLocaleString()}
      </span>
      <span className="flex-1" />
      <span className="hidden items-center gap-2 sm:flex">
        <Select
          value={String(pageSize)}
          onValueChange={(value) => onPageSizeChange(Number(value))}
        >
          <SelectTrigger className="h-8 w-[72px] text-[12.5px]">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {pageSizeOptions.map((size) => (
              <SelectItem key={size} value={String(size)}>
                {size}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        per page
      </span>
      <Button
        variant="outline"
        size="sm"
        disabled={page <= 1}
        onClick={() => onPageChange(page - 1)}
      >
        Previous
      </Button>
      <span>
        Page {page} of {totalPages}
      </span>
      <Button
        variant="outline"
        size="sm"
        disabled={page >= totalPages}
        onClick={() => onPageChange(page + 1)}
      >
        Next
      </Button>
    </div>
  );
};
