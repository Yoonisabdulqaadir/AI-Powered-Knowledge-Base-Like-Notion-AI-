"use client";

import { useCallback, useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

type Health = {
  ok: boolean;
  service?: string;
  time?: string;
  error?: string;
};

const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:4000";
const HEALTH_URL = `${API_BASE.replace(/\/$/, "")}/health`;

export function BackendHealth() {
  const [data, setData] = useState<Health | null>(null);
  const [loading, setLoading] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch(HEALTH_URL, { cache: "no-store" });
      if (!res.ok) {
        setData({ ok: false, error: `HTTP ${res.status}` });
        return;
      }
      const json = (await res.json()) as Health;
      setData(json);
    } catch (e) {
      setData({ ok: false, error: e instanceof Error ? e.message : "Request failed" });
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const ok = Boolean(data?.ok);

  return (
    <Card>
      <div className="flex items-start justify-between gap-4">
        <div className="grid gap-1">
          <div className="text-sm font-semibold">Backend Health (Port Test)</div>
          <div className="text-xs text-text-secondary">
            Endpoint:{" "}
            <a
              className="font-mono underline decoration-border underline-offset-4 hover:text-text-primary"
              href={HEALTH_URL}
              target="_blank"
              rel="noreferrer"
            >
              {HEALTH_URL}
            </a>
          </div>
        </div>

        <Button variant="secondary" onClick={load} disabled={loading}>
          {loading ? "Checking..." : "Re-check"}
        </Button>
      </div>

      <div className="mt-4 rounded-xl border border-border bg-bg-primary p-4">
        <div className="flex items-center gap-2">
          <span
            className={`inline-block h-2.5 w-2.5 rounded-full ${
              loading ? "bg-warning" : ok ? "bg-success" : "bg-error"
            }`}
          />
          <div className="text-sm font-semibold">
            {loading ? "Checking…" : ok ? "OK" : "Not reachable"}
          </div>
        </div>

        <div className="mt-2 text-xs text-text-secondary">
          {data?.service ? <div>Service: {data.service}</div> : null}
          {data?.time ? <div>Time: {data.time}</div> : null}
          {data?.error ? <div>Error: {data.error}</div> : null}
          {!data && !loading ? <div>No data yet.</div> : null}
        </div>
      </div>
    </Card>
  );
}

