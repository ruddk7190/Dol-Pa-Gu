"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function VerifyPage() {
  const [passcode, setPasscode] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const res = await fetch("/api/verify", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ passcode }),
    });

    if (res.ok) {
      router.push("/chat");
    } else {
      setError("인증 코드가 올바르지 않습니다.");
      setLoading(false);
    }
  };

  return (
    <main className="min-h-dvh flex flex-col items-center justify-center px-6">
      <div className="max-w-sm w-full space-y-8">

        {/* 헤더 */}
        <div className="text-center space-y-2">
          <div className="flex justify-center mb-4">
            <div className="w-16 h-11 rounded-full bg-gradient-to-br from-slate-600 to-slate-800 flex items-center justify-center shadow-lg shadow-indigo-950/40">
              <div className="w-6 h-3.5 rounded-full bg-slate-900/60" />
            </div>
          </div>
          <h2 className="text-xl font-light text-slate-200">패키지 인증</h2>
          <p className="text-xs text-slate-500">
            동봉 카드의 인증 코드를 입력하세요
          </p>
        </div>

        {/* 폼 */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            value={passcode}
            onChange={(e) => setPasscode(e.target.value.toUpperCase())}
            placeholder="· · · · · ·"
            className="w-full px-4 py-3.5 rounded-xl bg-slate-800/60 border border-slate-700/60 text-slate-100 placeholder-slate-600 text-center text-xl tracking-[0.5em] focus:outline-none focus:border-indigo-500/70 transition-colors"
            autoComplete="off"
            autoFocus
          />

          {error && (
            <p className="text-xs text-red-400/90 text-center">{error}</p>
          )}

          <button
            type="submit"
            disabled={loading || !passcode.trim()}
            className="w-full py-3.5 rounded-xl bg-indigo-600/80 hover:bg-indigo-600 disabled:opacity-40 disabled:cursor-not-allowed text-white text-sm font-medium transition-all duration-200 active:scale-[0.98]"
          >
            {loading ? "확인 중…" : "입장하기"}
          </button>
        </form>
      </div>
    </main>
  );
}
