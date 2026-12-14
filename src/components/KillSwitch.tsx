"use client";

import { useState } from "react";
import { OctagonX } from "lucide-react";
import { requireStopAcknowledgement } from "@/lib/stop-response";

export default function KillSwitch() {
  const [phase, setPhase] = useState<"idle" | "pending" | "acknowledged" | "error">("idle");
  const [message, setMessage] = useState("");

  const handleKill = async () => {
    if (phase === "pending") return;
    if (!confirm("Botの停止を要求しますか？\n停止APIへ要求を送ります。注文の取消・保有資産の売却は行いません。")) return;
    setPhase("pending");
    setMessage("停止要求を送信中。まだ停止確認は取れていません。");
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 15000);
    try {
      const response = await fetch("/api/bot/kill", { method: "POST", signal: controller.signal });
      await requireStopAcknowledgement(response);
      setPhase("acknowledged");
      setMessage("停止APIの正常応答を受信。実行中処理の完了・注文取消は未確認です。稼働状態はダッシュボードで確認してください。");
    } catch (error) {
      setPhase("error");
      setMessage(error instanceof Error && error.name !== "AbortError" ? error.message : "応答がありません。停止状態は不明です。再試行できます。");
    } finally {
      clearTimeout(timeout);
    }
  };

  return (
    <div className="relative shrink-0">
      <button onClick={handleKill} disabled={phase === "pending"}
        aria-describedby={message ? "stop-feedback" : undefined}
        className="flex min-h-11 items-center gap-1.5 rounded-xl border border-red-400/40 bg-red-950/70 px-3 py-2 text-sm font-semibold text-red-200 transition-colors hover:bg-red-900 disabled:opacity-60">
        <OctagonX size={17} aria-hidden="true" />
        {phase === "pending" ? "停止要求中…" : phase === "acknowledged" ? "停止応答あり・再要求" : phase === "error" ? "停止未確認・再試行" : "Bot停止を要求"}
      </button>
      {message && <p id="stop-feedback" role={phase === "error" ? "alert" : "status"}
        className={`absolute right-0 top-full z-50 mt-2 w-64 rounded-xl border bg-zinc-950 p-3 text-xs leading-relaxed shadow-xl ${phase === "error" ? "border-red-800 text-red-200" : "border-zinc-700 text-zinc-200"}`}>
        {message}
      </p>}
    </div>
  );
}
