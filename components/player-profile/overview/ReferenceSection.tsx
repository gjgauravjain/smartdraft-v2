type ReferenceSectionProps = {
  externalId: string | null;
};

export function ReferenceSection({ externalId }: ReferenceSectionProps) {
  if (!externalId) return null;

  return (
    <p className="px-1 text-[11px] text-muted-foreground">
      Champion Data ID: {externalId}
    </p>
  );
}
