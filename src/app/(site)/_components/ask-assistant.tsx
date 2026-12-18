"use client";
import { MessageSquareText } from "lucide-react";
import { Button } from "@/components/ui/button";

/** Opens the site's chat assistant, which answers questions about my work. */
export function AskAssistant() {
  return (
    <div className="mt-6 flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
      Something else?
      <Button variant="soft" size="sm" pill onClick={() => window.dispatchEvent(new Event("open-portfolio-chat"))}>
        <MessageSquareText /> Ask my assistant
      </Button>
    </div>
  );
}
