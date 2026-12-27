type ComingSoonTabProps = {
  label: string;
};

export const ComingSoonTab = ({ label }: ComingSoonTabProps) => (
  <p className="py-10 text-center text-[13px] text-muted-foreground">
    {label} is coming soon.
  </p>
);
