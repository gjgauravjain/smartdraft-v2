"use client";

import { useMemo, useState } from "react";
import { PlayerFormEntryType } from "@/app/api/type/player-profile";
import {
  useGetFormTemplates,
  useGetPlayerForms,
} from "@/app/api/react-query/player-profile";
import { ErrorState } from "@/components/common/ErrorState";
import SdTable, { SdColumnDef } from "@/components/common/SdTable";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { useIsMobile } from "@/hooks/use-mobile";
import { formatDate } from "@/lib/utils";
import { Plus } from "lucide-react";
import { EntryCell } from "./EntryCell";
import { EntryFormDialog } from "./EntryFormDialog";
import { EntryViewDialog } from "./EntryViewDialog";
import { MobileEntryCard } from "./MobileEntryCard";
import { TemplateChip } from "./TemplateChip";
import { getTemplateLabel } from "./util";

const ALL_TEMPLATES = "all";

type NotesFormsTabProps = {
  orgId: string;
  playerId: string;
  canSee: boolean;
  canChange: boolean;
};

export const NotesFormsTab = ({
  orgId,
  playerId,
  canSee,
  canChange,
}: NotesFormsTabProps) => {
  const { data: entries, isLoading, isError, refetch } = useGetPlayerForms(
    orgId,
    playerId,
    canSee,
  );
  const { data: templates = [] } = useGetFormTemplates(canSee);
  const isMobile = useIsMobile();
  const [viewEntry, setViewEntry] = useState<PlayerFormEntryType | null>(null);
  const [formEntry, setFormEntry] = useState<PlayerFormEntryType | null>(null);
  const [newTemplateName, setNewTemplateName] = useState<string | null>(null);
  const [templateFilter, setTemplateFilter] = useState(ALL_TEMPLATES);

  const rows = useMemo(() => {
    const all = entries ?? [];
    if (templateFilter === ALL_TEMPLATES) return all;
    return all.filter((entry) => entry.name === templateFilter);
  }, [entries, templateFilter]);

  const columns: SdColumnDef<PlayerFormEntryType>[] = [
    {
      key: "date",
      label: "Date",
      width: "1fr",
      render: (entry) => (
        <span className="text-[13px] text-foreground">
          {formatDate(entry.createdAt, "DD MMM YYYY")}
        </span>
      ),
    },
    {
      key: "template",
      label: "Template",
      width: "1.2fr",
      render: (entry) => <TemplateChip templateName={entry.name} />,
    },
    {
      key: "entry",
      label: "Entry",
      width: "2.4fr",
      render: (entry) => <EntryCell entry={entry} />,
    },
    {
      key: "author",
      label: "Author",
      width: "1fr",
      render: (entry) => (
        <span className="text-[13px] text-muted-foreground">
          {entry.createdBy}
        </span>
      ),
    },
  ];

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

  return (
    <div className="overflow-hidden rounded-xl border border-border bg-card p-4">
      <div className="mb-2.5 flex items-center gap-2">
        <Select value={templateFilter} onValueChange={setTemplateFilter}>
          <SelectTrigger className="w-[180px]">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value={ALL_TEMPLATES}>All templates</SelectItem>
            {templates.map((template) => (
              <SelectItem key={template.name} value={template.name}>
                {getTemplateLabel(template.name)}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <span className="flex-1" />
        {canChange && (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button size="sm">
                <Plus className="h-4 w-4" /> New entry
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              {templates.map((template) => (
                <DropdownMenuItem
                  key={template.name}
                  onClick={() => setNewTemplateName(template.name)}
                >
                  {getTemplateLabel(template.name)}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        )}
      </div>

      {rows.length === 0 && (
        <p className="py-10 text-center text-[13px] text-muted-foreground">
          No entries
        </p>
      )}

      {rows.length > 0 && isMobile && (
        <div className="flex flex-col">
          {rows.map((entry) => (
            <MobileEntryCard
              key={entry.id}
              entry={entry}
              onClick={() => setViewEntry(entry)}
            />
          ))}
        </div>
      )}

      {rows.length > 0 && !isMobile && (
        <SdTable
          data={rows}
          columns={columns}
          rowKey={(entry) => entry.id}
          onRowClick={(entry) => setViewEntry(entry)}
          className="-mx-4 -mb-4 rounded-none rounded-b-xl border-0"
        />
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
        open={!!newTemplateName || !!formEntry}
        entry={formEntry}
        templateName={newTemplateName}
        onClose={() => {
          setNewTemplateName(null);
          setFormEntry(null);
        }}
      />
    </div>
  );
};
