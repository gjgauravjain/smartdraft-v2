import { cn } from "@/lib/utils";
import { getTemplateLabel, getTemplateTint } from "./util";

const TINT_CLASSES: Record<string, string> = {
  blue: "bg-cat-blue-bg text-cat-blue-fg",
  violet: "bg-cat-violet-bg text-cat-violet-fg",
  neutral: "bg-muted text-muted-foreground",
};

export const TemplateChip = ({ templateName }: { templateName: string }) => {
  return (
    <span
      className={cn(
        "inline-flex w-fit items-center whitespace-nowrap rounded-full px-2 py-0.5 text-[11px] font-semibold",
        TINT_CLASSES[getTemplateTint(templateName)],
      )}
    >
      {getTemplateLabel(templateName)}
    </span>
  );
};
