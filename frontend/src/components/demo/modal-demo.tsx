"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/modal";

export function ModalDemo() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button variant="secondary" onClick={() => setOpen(true)}>
        Open Modal
      </Button>
      <Modal
        open={open}
        onOpenChange={setOpen}
        title="AI Semantic Search"
        description='Try: "Find documents about database design patterns"'
      >
        <div className="grid gap-3">
          <div className="rounded-xl border border-border bg-bg-secondary p-3">
            <div className="text-xs font-semibold text-text-secondary">
              Results (semantic matches)
            </div>
            <div className="mt-2 grid gap-2">
              <div className="rounded-lg border border-border bg-bg-primary p-3">
                <div className="text-sm font-semibold">MongoDB Schema Design</div>
                <div className="mt-1 text-xs text-text-secondary">95% match</div>
              </div>
              <div className="rounded-lg border border-border bg-bg-primary p-3">
                <div className="text-sm font-semibold">Microservices Data Patterns</div>
                <div className="mt-1 text-xs text-text-secondary">87% match</div>
              </div>
            </div>
          </div>
          <div className="flex items-center justify-end gap-2">
            <Button variant="ghost" onClick={() => setOpen(false)}>
              Close
            </Button>
            <Button>Ask AI Follow-up</Button>
          </div>
        </div>
      </Modal>
    </>
  );
}

