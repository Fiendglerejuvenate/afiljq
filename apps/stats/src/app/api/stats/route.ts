// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { getCollector } from "@/lib/collector";

export const dynamic = "force-dynamic";

export async function GET(): Promise<Response> {
  const collector = getCollector();
  collector.start();
  const snapshot = await collector.snapshot();
  return Response.json(snapshot, {
    headers: { "cache-control": "no-store" },
  });
}
