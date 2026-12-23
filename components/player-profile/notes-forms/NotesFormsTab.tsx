"use client";

import { useState } from "react";
import { PlayerFormEntryType } from "@/app/api/type/player-profile";
import { useGetPlayerForms } from "@/app/api/react-query/player-profile";
import { ErrorState } from "@/components/common/ErrorState";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Plus } from "lucide-react";
import { EntryFormDialog } from "./EntryFormDialog";
import { EntryViewDialog } from "./EntryViewDialog";

type NotesFormsTabProps = {
  orgId: string;
  playerId: string;
  canSee: boolean;
  canChange: boolean;
};

export function NotesFormsTab({
  orgId,
  playerId,
  canSee,
  canChange,
}: NotesFormsTabProps) {
  const { data: entries, isLoading, isError, refetch } = useGetPlayerForms(
    orgId,
    playerId,
    canSee,
  );
  const [viewEntry, setViewEntry] = useState<PlayerFormEntryType | null>(null);
  const [formEntry, setFormEntry] = useState<PlayerFormEntryType | null>(null);
  const [isAdding, setIsAdding] = useState(false);

  if (!canSee) {
    return (
      <p className="py-10 text-center text-[13px] text-muted-foreground">
        You don&apos;t have access to notes &amp; forms.
      </p>
    );
  }

  if (isLoading) {
    return <Skeleton className="h-48 w-full rounded-xl" />;
  }

  if (isError) {
    return <ErrorState message="Could not load this tab." onRetry={refetch} />;
  }

  const rows = entries ?? [];

  return (
    <div className="flex flex-col gap-3">
      <div className="flex justify-end">
        {canChange && (
          <Button size="sm" onClick={() => setIsAdding(true)}>
            <Plus className="h-4 w-4" /> New entry
          </Button>
        )}
      </div>

      {rows.length === 0 ? (
        <p className="py-10 text-center text-[13px] text-muted-foreground">
          No entries
        </p>
      ) : (
        <div className="flex flex-col gap-2">
          {rows.map((entry) => (
            <button
              key={entry.id}
              type="button"
              onClick={() => setViewEntry(entry)}
              className="rounded-xl border border-border bg-card p-3.5 text-left transition-colors hover:bg-accent/40"
            >
              <div className="flex items-center justify-between">
                <span className="text-[13px] font-semibold text-foreground">
                  {entry.name}
                </span>
                <span className="text-[11px] text-muted-foreground">
                  {entry.createdAt} · {entry.createdBy}
                </span>
              </div>
              <p className="mt-1 line-clamp-2 text-[12.5px] text-muted-foreground">
                {entry.fields.map((field) => field.value).filter(Boolean).join(" · ")}
              </p>
            </button>
          ))}
        </div>
      )}

      <EntryViewDialog
        orgId={orgId}
        playerId={playerId}
        entry={viewEntry}
        canChange={canChange}
        onClose={() => setViewEntry(null)}
        onEdit={(entry) => {
          setViewEntry(null);
          setFormEntry(entry);
        }}
      />

      <EntryFormDialog
        orgId={orgId}
        playerId={playerId}
        open={isAdding || !!formEntry}
        entry={formEntry}
        onClose={() => {
          setIsAdding(false);
          setFormEntry(null);
        }}
      />
    </div>
  );
}
