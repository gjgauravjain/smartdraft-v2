import { LockIcon } from "lucide-react";

export const NoAccess = () => (
  <div className="flex items-center justify-center flex-1 w-full">
    <div className="text-center max-w-95">
      <div className="w-16 h-16 rounded-2xl bg-muted border border-border text-muted-foreground flex items-center justify-center mx-auto mb-4.5">
        <LockIcon size={16} />
      </div>

      <p className="text-[18px] font-bold text-foreground">
        You don&apos;t have access to this page
      </p>
    </div>
  </div>
);
