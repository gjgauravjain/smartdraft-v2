"use client";

import { cn } from "@/lib/utils";
import { PreviousAgentAction } from "@/app/api/type/player-manager";
import { AskOption } from "./type";

type PreviousAgentQuestionProps = {
  heading: string;
  options: AskOption[];
  pick: PreviousAgentAction | null;
  onPick: (action: PreviousAgentAction) => void;
};

export const PreviousAgentQuestion = ({
  heading,
  options,
  pick,
  onPick,
}: PreviousAgentQuestionProps) => (
  <div className="flex flex-col gap-3">
    <p className="text-[13.5px] font-semibold text-foreground">{heading}</p>
    <div className="flex flex-col gap-2">
      {options.map((option) => (
        <label
          key={option.action}
          className={cn(
            "flex cursor-pointer flex-col gap-0.5 rounded-lg border px-3 py-2.5 transition-colors",
            pick === option.action
              ? "border-primary bg-primary-light dark:bg-primary/20"
              : "border-border hover:bg-muted",
          )}
        >
          <span className="flex items-center gap-2">
            <input
              type="radio"
              name="previous-agent-action"
              checked={pick === option.action}
              onChange={() => onPick(option.action)}
              className="h-3.5 w-3.5"
            />
            <span className="text-[13px] font-bold text-foreground">
              {option.label}
            </span>
          </span>
          <span className="pl-5.5 text-[12px] text-muted-foreground">
            {option.description}
          </span>
        </label>
      ))}
    </div>
  </div>
);
