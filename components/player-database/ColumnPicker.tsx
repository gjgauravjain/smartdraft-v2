"use client";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Columns3 } from "lucide-react";
import { PlayerDatabaseColumnKey } from "./type";
import { PLAYER_DATABASE_COLUMNS } from "./util";

type ColumnPickerProps = {
  columns: PlayerDatabaseColumnKey[];
  onToggle: (key: PlayerDatabaseColumnKey, visible: boolean) => void;
  onReset: () => void;
};

export const ColumnPicker = ({
  columns,
  onToggle,
  onReset,
}: ColumnPickerProps) => {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline" size="sm">
          <Columns3 className="h-4 w-4" />
          Columns
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-56 p-4" align="end">
        <p className="mb-2 text-[13px] font-semibold text-foreground">Columns</p>
        <label className="flex items-center gap-2 py-1 text-[13px] text-muted-foreground">
          <Checkbox checked disabled />
          Name
        </label>
        <div className="flex flex-col">
          {PLAYER_DATABASE_COLUMNS.map((column) => (
            <label
              key={column.key}
              className="flex items-center gap-2 py-1 text-[13px] text-foreground"
            >
              <Checkbox
                checked={columns.includes(column.key)}
                onCheckedChange={(checked) =>
                  onToggle(column.key, checked === true)
                }
              />
              {column.label}
            </label>
          ))}
        </div>
        <Button variant="ghost" size="sm" className="mt-2" onClick={onReset}>
          Reset columns
        </Button>
      </PopoverContent>
    </Popover>
  );
};
