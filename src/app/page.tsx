import Link from "next/link";
import { Jua } from "next/font/google";

const jua = Jua({ weight: "400", subsets: ["latin"] });

export default function HomePage() {
  return (
    <main className="relative min-h-dvh flex flex-col items-center justify-center px-8 overflow-hidden">

      {/* 밤하늘 배경 그라디언트 */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_#252b52_0%,_#131b2e_60%)]" />

      {/* 별빛 장식 */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[
          { top: "12%", left: "18%", size: 1.5, opacity: 0.5 },
          { top: "8%",  left: "72%", size: 1,   opacity: 0.4 },
          { top: "22%", left: "88%", size: 1.5, opacity: 0.6 },
          { top: "35%", left: "6%",  size: 1,   opacity: 0.35 },
          { top: "18%", left: "52%", size: 1,   opacity: 0.3 },
          { top: "68%", left: "82%", size: 1.5, opacity: 0.4 },
          { top: "75%", left: "14%", size: 1,   opacity: 0.35 },
          { top: "55%", left: "92%", size: 1,   opacity: 0.3 },
          { top: "88%", left: "45%", size: 1.5, opacity: 0.4 },
          { top: "42%", left: "78%", size: 1,   opacity: 0.25 },
        ].map((star, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-white animate-pulse"
            style={{
              top: star.top,
              left: star.left,
              width: `${star.size}px`,
              height: `${star.size}px`,
              opacity: star.opacity,
              animationDuration: `${2.5 + (i % 4) * 0.8}s`,
              animationDelay: `${(i % 5) * 0.6}s`,
            }}
          />
        ))}
      </div>

      {/* 메인 콘텐츠 */}
      <div className="relative z-10 max-w-xs w-full flex flex-col items-center gap-6 text-center">

        {/* 워리스톤 캐릭터 */}
        <div className="relative flex items-center justify-center">
          {/* 글로우 */}
          <div className="absolute w-48 h-48 rounded-full bg-indigo-500/10 blur-3xl" />

          <svg
            width="240"
            height="165"
            viewBox="0 0 280 175"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="relative drop-shadow-[0_10px_36px_rgba(99,102,241,0.18)]"
          >
            <defs>
              <radialGradient id="stoneGrad" cx="34%" cy="28%" r="70%">
                <stop offset="0%"   stopColor="#717d8f" />
                <stop offset="35%"  stopColor="#4f5a6a" />
                <stop offset="70%"  stopColor="#38424f" />
                <stop offset="100%" stopColor="#252d38" />
              </radialGradient>
              <radialGradient id="thumbGrad" cx="50%" cy="40%" r="55%">
                <stop offset="0%"   stopColor="#171e2a" />
                <stop offset="100%" stopColor="#273040" />
              </radialGradient>
            </defs>

            {/* 바닥 그림자 — 큰 돌 */}
            <ellipse cx="114" cy="145" rx="74" ry="5" fill="black" fillOpacity="0.28" />
            {/* 바닥 그림자 — 아기 돌 1 */}
            <ellipse cx="205" cy="153" rx="23" ry="4" fill="black" fillOpacity="0.24" />
            {/* 바닥 그림자 — 아기 돌 2 */}
            <ellipse cx="232" cy="156" rx="15" ry="3" fill="black" fillOpacity="0.20" />

            {/* 돌 몸체 — 가로형 비대칭 강돌 */}
            <path
              d="
                M 52 28
                C 68 18, 96 14, 124 16
                C 148 18, 168 12, 188 24
                C 208 36, 216 54, 214 74
                C 212 90, 218 104, 208 118
                C 198 130, 178 138, 154 142
                C 130 146, 100 144, 78 138
                C 56 132, 36 120, 28 104
                C 20 88, 24 68, 32 52
                C 38 40, 42 34, 52 28
                Z
              "
              fill="url(#stoneGrad)"
            />

            {/* 왼쪽 위 작은 돌출부 */}
            <path d="M 42 50 C 34 42, 30 34, 40 28 C 48 24, 54 30, 48 42 Z" fill="#424f5e" />

            {/* 오른쪽 아래 평평한 면 */}
            <path d="M 192 114 C 200 106, 208 104, 206 116 C 204 126, 196 130, 190 124 Z" fill="#3a4655" />

            {/* 상단 하이라이트 — 작고 분산 */}
            <ellipse cx="96"  cy="34" rx="16" ry="5" fill="white" fillOpacity="0.04" transform="rotate(-20 96 34)" />
            <ellipse cx="130" cy="30" rx="10" ry="3" fill="white" fillOpacity="0.03" transform="rotate(-10 130 30)" />

            {/* 표면 질감 결 */}
            <path d="M 60 30 C 90 22, 140 24, 170 38" stroke="white" strokeOpacity="0.03" strokeWidth="1" fill="none" strokeLinecap="round" />
            <path d="M 32 80 C 40 68, 56 62, 70 62"   stroke="white" strokeOpacity="0.025" strokeWidth="0.8" fill="none" strokeLinecap="round" />

            {/* 흠집 1 — 오른쪽 위, 얕은 풍화 자국 */}
            <path d="M 176 29 C 179 32, 182 36, 185 40" stroke="#0a1520" strokeWidth="0.7" strokeLinecap="round" fill="none" opacity="0.28"/>
            <path d="M 178 28 C 180 31, 183 35, 185 38" stroke="#0a1520" strokeWidth="0.5" strokeLinecap="round" fill="none" opacity="0.18"/>
            {/* 흠집 1 주변 점묘 */}
            <circle cx="172" cy="30" r="0.8" fill="#080f18" opacity="0.52"/>
            <circle cx="174" cy="33" r="0.7" fill="#080f18" opacity="0.48"/>
            <circle cx="170" cy="35" r="0.9" fill="#080f18" opacity="0.50"/>
            <circle cx="173" cy="37" r="0.7" fill="#080f18" opacity="0.45"/>

            {/* 흠집 2 — 왼쪽, 작은 풍화 */}
            <path d="M 41 90 C 43 93, 46 96, 49 100" stroke="#0a1520" strokeWidth="0.6" strokeLinecap="round" fill="none" opacity="0.24"/>
            <path d="M 43 89 C 44 92, 47 95, 49 98"  stroke="#0a1520" strokeWidth="0.4" strokeLinecap="round" fill="none" opacity="0.16"/>

            {/* 흠집 3 — 오른쪽 아래, 불규칙 갈라짐 */}
            <path d="M 185 100 C 187 104, 190 107, 191 111" stroke="#0a1520" strokeWidth="0.7" strokeLinecap="round" fill="none" opacity="0.26"/>
            <path d="M 191 111 C 194 115, 196 117, 198 120"  stroke="#0a1520" strokeWidth="0.55" strokeLinecap="round" fill="none" opacity="0.2"/>
            <path d="M 191 111 C 189 114, 187 117, 185 120"  stroke="#0a1520" strokeWidth="0.55" strokeLinecap="round" fill="none" opacity="0.2"/>

            {/* 찌그러진 흠집 A — 왼쪽 위 (점묘) */}
            <circle cx="69"  cy="41" r="0.9" fill="#080f18" opacity="0.55"/>
            <circle cx="71"  cy="43" r="0.7" fill="#080f18" opacity="0.50"/>
            <circle cx="68"  cy="44" r="0.8" fill="#080f18" opacity="0.52"/>
            <circle cx="72"  cy="45" r="0.9" fill="#080f18" opacity="0.55"/>
            <circle cx="70"  cy="47" r="0.7" fill="#080f18" opacity="0.48"/>
            <circle cx="73"  cy="43" r="0.6" fill="#080f18" opacity="0.45"/>

            {/* 찌그러진 흠집 B — 오른쪽 턱밑 (점묘) */}
            <circle cx="163" cy="129" r="0.9" fill="#080f18" opacity="0.55"/>
            <circle cx="165" cy="131" r="0.7" fill="#080f18" opacity="0.50"/>
            <circle cx="163" cy="133" r="0.8" fill="#080f18" opacity="0.52"/>
            <circle cx="166" cy="134" r="0.9" fill="#080f18" opacity="0.55"/>
            <circle cx="164" cy="136" r="0.7" fill="#080f18" opacity="0.48"/>
            <circle cx="167" cy="132" r="0.6" fill="#080f18" opacity="0.45"/>

            {/* 볼터치 */}
            <ellipse cx="82"  cy="99" rx="5.5" ry="3" fill="#f9a8d4" fillOpacity="0.22" />
            <ellipse cx="150" cy="98" rx="5.5" ry="3" fill="#f9a8d4" fillOpacity="0.22" />

            {/* 왼쪽 눈 — 반달, 살짝 처짐 */}
            <path d="M 88 88 Q 94 84, 100 89" stroke="#cfd3db" strokeWidth="1.8" strokeLinecap="round" fill="none" />
            <circle cx="94" cy="91" r="1.2" fill="#cfd3db" opacity="0.5" />

            {/* 오른쪽 눈 — 반달, 더 처지고 낮음 (짝눈) */}
            <path d="M 118 90 Q 125 86, 132 92" stroke="#cfd3db" strokeWidth="1.8" strokeLinecap="round" fill="none" />
            <circle cx="125" cy="94" r="1.2" fill="#cfd3db" opacity="0.5" />

            {/* ── 아기 돌멩이 1 — 큰돌 오른쪽에 겹쳐서, 바닥에 붙음 ── */}
            <path
              d="M 182 112 C 186 100, 202 97, 216 102 C 228 107, 230 122, 226 134 C 222 146, 206 152, 193 148 C 180 143, 179 126, 182 112 Z"
              fill="url(#babyGrad1)"
            />
            <ellipse cx="201" cy="102" rx="10" ry="4" fill="white" fillOpacity="0.07" transform="rotate(-15 201 102)" />
            {/* 찌그러진 흠집 — 얕은 풍화 */}
            <path d="M 222 118 C 224 120, 225 123, 224 126" stroke="#0a1520" strokeWidth="0.65" strokeLinecap="round" fill="none" opacity="0.28"/>
            <path d="M 223 118 C 226 120, 227 123, 226 126" stroke="#0a1520" strokeWidth="0.45" strokeLinecap="round" fill="none" opacity="0.18"/>
            {/* 아기 1 눈 */}
            <circle cx="193" cy="117" r="1.1" fill="#cfd3db" opacity="0.85" />
            <circle cx="199" cy="117" r="1.1" fill="#cfd3db" opacity="0.85" />
            {/* 아기 1 입 */}
            <path d="M 193 121 Q 196 124, 199 121" stroke="#cfd3db" strokeWidth="0.9" strokeLinecap="round" fill="none" />

            {/* ── 아기 돌멩이 2 — 아기1에 겹쳐서, 바닥에 붙음 ── */}
            <path
              d="M 214 128 C 217 120, 228 118, 237 122 C 246 126, 246 138, 242 146 C 238 154, 226 155, 218 151 C 210 147, 211 136, 214 128 Z"
              fill="url(#babyGrad2)"
            />
            <ellipse cx="227" cy="122" rx="7" ry="3" fill="white" fillOpacity="0.07" transform="rotate(-10 227 122)" />
            {/* 아기 2 눈 */}
            <circle cx="224" cy="136" r="1.1" fill="#cfd3db" opacity="0.85" />
            <circle cx="230" cy="136" r="1.1" fill="#cfd3db" opacity="0.85" />
            {/* 아기 2 입 */}
            <path d="M 224 140 Q 227 143, 230 140" stroke="#cfd3db" strokeWidth="0.9" strokeLinecap="round" fill="none" />

            <defs>
              <radialGradient id="babyGrad1" cx="35%" cy="30%" r="65%">
                <stop offset="0%"   stopColor="#6b7a8d" />
                <stop offset="60%"  stopColor="#4a5568" />
                <stop offset="100%" stopColor="#2d3748" />
              </radialGradient>
              <radialGradient id="babyGrad2" cx="35%" cy="30%" r="65%">
                <stop offset="0%"   stopColor="#64748b" />
                <stop offset="60%"  stopColor="#475569" />
                <stop offset="100%" stopColor="#2d3a4a" />
              </radialGradient>
            </defs>

            {/* 입 — 위쪽이 살짝 웃는 모양의 벌어진 입 */}
            <path
              d="M 104 105 Q 104 99, 111 99 Q 118 99, 118 105 Q 118 112, 111 112 Q 104 112, 104 105 Z"
              fill="#1a2130" fillOpacity="0.75"
            />
            {/* 혀 */}
            <ellipse cx="111" cy="110" rx="4" ry="2.5" fill="#f87171" fillOpacity="0.55" />
          </svg>
        </div>

        {/* 텍스트 */}
        <div className="flex flex-col gap-5">
          <h1 className={`${jua.className} text-[2.525rem] text-slate-100 tracking-[0.1em] leading-tight`}>
            돌파구
          </h1>
          <div className="flex flex-col gap-1.5">
            <p className="text-[0.95rem] font-light text-slate-300 leading-loose tracking-wide">
              오늘 하루, 마음이 무겁지 않으셨나요?
            </p>
            <p className="text-[0.8rem] font-light text-slate-500 leading-loose">
              돌 하나를 손에 쥐고, 편하게 털어놓으세요.<br />
              조용히 귀 기울이겠습니다.
            </p>
          </div>
        </div>

        {/* 버튼 */}
        <div className="w-full flex flex-col gap-4">
          <Link
            href="/verify"
            className="relative block w-full py-4 rounded-2xl text-[0.9rem] font-light text-white tracking-widest overflow-hidden group"
            style={{
              background: "linear-gradient(135deg, rgba(99,102,241,0.7) 0%, rgba(139,92,246,0.7) 100%)",
              boxShadow: "0 0 30px rgba(99,102,241,0.2), inset 0 1px 0 rgba(255,255,255,0.1)",
            }}
          >
            <span className="relative z-10">지금 시작하기</span>
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              style={{ background: "linear-gradient(135deg, rgba(99,102,241,0.9) 0%, rgba(139,92,246,0.9) 100%)" }} />
          </Link>

          <p className="text-[0.7rem] text-slate-600 tracking-wide">
            패키지 동봉 카드의 인증 코드로 입장합니다
          </p>
        </div>

      </div>

      {/* 하단 흐릿한 빛 */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-64 h-32 rounded-full bg-indigo-900/20 blur-3xl pointer-events-none" />

    </main>
  );
}
