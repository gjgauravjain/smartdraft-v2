"use client";

import { useState } from "react";
import { PlayerImportFile } from "@/app/api/type/player-import";
import { ErrorState } from "@/components/common/ErrorState";
import { Chip } from "@/components/ui/Chip";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import { formatFileSize, formatImportDate } from "./util";

type ChooseFileStepProps = {
  files: PlayerImportFile[];
  isLoading: boolean;
  isError: boolean;
  onRetry: () => void;
  onSelectFile: (fileName: string) => void;
};

const VISIBLE_COUNT = 3;

export const ChooseFileStep = ({
  files,
  isLoading,
  isError,
  onRetry,
  onSelectFile,
}: ChooseFileStepProps) => {
  const [showAll, setShowAll] = useState(false);

  if (isLoading) {
    return (
      <div className="flex flex-col gap-2">
        <Skeleton className="h-16 w-full" />
        <Skeleton className="h-16 w-full" />
        <Skeleton className="h-16 w-full" />
      </div>
    );
  }

  if (isError) {
    return (
      <div className="py-10">
        <ErrorState message="Files could not be loaded." onRetry={onRetry} />
      </div>
    );
  }

  if (!files.length) {
    return (
      <p className="py-10 text-center text-[13px] text-muted-foreground">
        No AFL player files yet. The next fetch runs overnight.
      </p>
    );
  }

  const sorted = [...files].sort(
    (a, b) => new Date(b.lastModified).getTime() - new Date(a.lastModified).getTime(),
  );
  const visible = showAll ? sorted : sorted.slice(0, VISIBLE_COUNT);
  const olderCount = sorted.length - VISIBLE_COUNT;

  return (
    <div className="flex flex-col gap-3">
      <p className="text-[13px] text-muted-foreground">
        Choose the saved AFL player file to check against your player list.
      </p>

      <div className="flex flex-col gap-2">
        {visible.map((file, index) => (
          <button
            key={file.fileName}
            type="button"
            onClick={() => onSelectFile(file.fileName)}
            className={cn(
              "flex items-center justify-between gap-3 rounded-xl border border-border px-4 py-3 text-left transition-colors hover:bg-muted/50",
            )}
          >
            <div>
              <span className="flex items-center text-[14px] font-semibold text-foreground">
                {file.fileName}
                {index === 0 && <Chip variant="success">Latest</Chip>}
              </span>
              <span className="block text-[12px] text-muted-foreground">
                Fetched {formatImportDate(file.lastModified)}
              </span>
              <span className="block text-[11px] text-muted-foreground">
                {formatFileSize(file.size)}
              </span>
            </div>
          </button>
        ))}
      </div>

      {!showAll && olderCount > 0 && (
        <button
          type="button"
          onClick={() => setShowAll(true)}
          className="self-start text-[12.5px] font-semibold text-primary hover:underline"
        >
          Show older files ({olderCount})
        </button>
      )}
    </div>
  );
};
