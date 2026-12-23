type SectionLinkProps = {
  label: string;
  onClick: () => void;
};

export const SectionLink = ({ label, onClick }: SectionLinkProps) => {
  return (
    <button
      type="button"
      onClick={onClick}
      className="text-[12.5px] font-semibold text-primary hover:underline"
    >
      {label}
    </button>
  );
};
