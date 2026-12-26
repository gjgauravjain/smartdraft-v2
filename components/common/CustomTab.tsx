import { TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";

export type TabOptionType = {
  label: string;
  value: string;
  toHide?: boolean;
};

type CustomTabProps = {
  tabOption: TabOptionType[];
  className?: string;
};

/** Must be rendered inside a shadcn `Tabs` root — it only supplies the trigger list. */
export function CustomTab({ tabOption, className }: CustomTabProps) {
  return (
    <TabsList
      className={cn(
        "h-auto justify-start gap-1 rounded-none border-b border-border bg-transparent p-0",
        className,
      )}
    >
      {tabOption
        .filter((tab) => !tab.toHide)
        .map((tab) => (
          <TabsTrigger
            key={tab.value}
            value={tab.value}
            className="-mb-px rounded-none border-b-2 border-transparent bg-transparent px-2.5 py-2 text-[13px] font-semibold text-muted-foreground shadow-none data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:text-primary data-[state=active]:shadow-none"
          >
            {tab.label}
          </TabsTrigger>
        ))}
    </TabsList>
  );
}
