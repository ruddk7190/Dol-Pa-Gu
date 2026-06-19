import Link from "next/link";

export default function HomePage() {
  return (
    <main className="min-h-dvh flex flex-col items-center justify-center px-6 py-12 text-center">
      <div className="max-w-sm w-full space-y-10">

        {/* 워리스톤 심볼 */}
        <div className="flex justify-center">
          <div className="w-28 h-20 rounded-full bg-gradient-to-br from-slate-600 to-slate-800 shadow-2xl shadow-indigo-950/60 flex items-center justify-center">
            <div className="w-10 h-6 rounded-full bg-slate-900/60" />
          </div>
        </div>

        <div className="space-y-4">
          <h1 className="text-4xl font-extralight tracking-[0.25em] text-slate-100">
            돌파구
          </h1>
          <p className="text-sm text-slate-400 leading-loose">
            손 안의 돌멩이 하나로<br />
            오늘의 무게를 내려놓으세요
          </p>
        </div>

        <Link
          href="/verify"
          className="block w-full py-3.5 rounded-2xl bg-indigo-600/80 hover:bg-indigo-600 text-white text-sm font-medium transition-all duration-200 active:scale-[0.98]"
        >
          시작하기
        </Link>

        <p className="text-xs text-slate-600">
          패키지 동봉 카드의 인증 코드가 필요합니다
        </p>
      </div>
    </main>
  );
}
