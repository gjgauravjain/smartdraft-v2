"use client";

import { useState } from "react";
import { ExternalLink, Mail, MoreVertical, Phone } from "lucide-react";
import { useIsMobile } from "@/hooks/use-mobile";
import { BottomSheet } from "@/components/common/BottomSheet";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

type AgencyContactMenuProps = {
  agencyName: string;
  phone: string | null;
  phoneHref: string | null;
  email: string | null;
  emailHref: string | null;
  websiteHref: string | null;
};

export const AgencyContactMenu = ({
  agencyName,
  phone,
  phoneHref,
  email,
  emailHref,
  websiteHref,
}: AgencyContactMenuProps) => {
  const isMobile = useIsMobile();
  const [sheetOpen, setSheetOpen] = useState(false);

  if (isMobile) {
    return (
      <>
        <button
          type="button"
          aria-label={`${agencyName} menu`}
          onClick={() => setSheetOpen(true)}
          className="flex h-11 w-11 items-center justify-center rounded-md text-muted-foreground"
        >
          <MoreVertical className="h-4 w-4" />
        </button>
        <BottomSheet
          open={sheetOpen}
          onClose={() => setSheetOpen(false)}
          title={agencyName}
        >
          <div className="flex flex-col gap-1 px-1 pb-2">
            {phoneHref && (
              <a
                href={phoneHref}
                className="flex h-11 items-center gap-3 rounded-md px-2 text-left text-sm font-semibold text-foreground hover:bg-secondary"
              >
                <Phone className="h-4 w-4" /> Call {phone}
              </a>
            )}
            {emailHref && (
              <a
                href={emailHref}
                className="flex h-11 items-center gap-3 rounded-md px-2 text-left text-sm font-semibold text-foreground hover:bg-secondary"
              >
                <Mail className="h-4 w-4" /> Email {email}
              </a>
            )}
            {websiteHref && (
              <a
                href={websiteHref}
                target="_blank"
                rel="noreferrer"
                className="flex h-11 items-center gap-3 rounded-md px-2 text-left text-sm font-semibold text-foreground hover:bg-secondary"
              >
                <ExternalLink className="h-4 w-4" /> Website
              </a>
            )}
          </div>
        </BottomSheet>
      </>
    );
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          type="button"
          aria-label={`${agencyName} menu`}
          className="flex h-8 w-8 items-center justify-center rounded-md text-muted-foreground hover:bg-secondary hover:text-foreground"
        >
          <MoreVertical className="h-4 w-4" />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        {phoneHref && (
          <DropdownMenuItem asChild>
            <a href={phoneHref}>
              <Phone className="h-3.5 w-3.5" /> Call {phone}
            </a>
          </DropdownMenuItem>
        )}
        {emailHref && (
          <DropdownMenuItem asChild>
            <a href={emailHref}>
              <Mail className="h-3.5 w-3.5" /> Email {email}
            </a>
          </DropdownMenuItem>
        )}
        {websiteHref && (
          <DropdownMenuItem asChild>
            <a href={websiteHref} target="_blank" rel="noreferrer">
              <ExternalLink className="h-3.5 w-3.5" /> Website
            </a>
          </DropdownMenuItem>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
