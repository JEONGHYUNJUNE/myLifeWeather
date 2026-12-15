import Link from "next/link";
import { ArrowUpRight, Headphones } from "lucide-react";

const spaces = [
  { href: "/hey-tablo", label: "LEARN", title: "Hey Tablo 영어 노트", subtitle: "Listen. Read. Make it yours.", description: "영어 한 문장, 한국어 한 문장. 에피소드 속 표현을 읽고 내 이야기로 말해 보세요.", detail: "영한 대본 · 단어와 표현 · GPT 학습", icon: Headphones, color: "bg-[#f1e6dd]", ink: "text-[#85553d]" },
  { href: "/hey-tablo/minasue-way", label: "LEARN", title: "minasue way 영어 노트", subtitle: "Mina Sue Choi · A little closer, every episode.", description: "최미나수의 일상과 생각을 영어로 듣고, 함께 읽으며 배워 보세요.", detail: "최근 에피소드 · 듣기 · 영어 학습", icon: Headphones, color: "bg-[#e8e9f3]", ink: "text-[#535575]" },
  { href: "/hey-tablo/in-your-dreams", label: "LEARN", title: "In Your Dreams 영어 노트", subtitle: "Owen Thiele · Dreams, friendship, and everything in between.", description: "오웬 틸과 게스트들의 솔직한 대화를 듣고, 일상에서 쓰는 영어 표현을 익혀 보세요.", detail: "YouTube · Spotify · 영한 대본과 표현", icon: Headphones, color: "bg-[#e2ece6]", ink: "text-[#426650]" },
];

export default function HomePage() {
  return <main className="min-h-screen bg-[#f7f5ef] text-[#263d34]">
    <div className="mx-auto max-w-6xl px-5 py-7 sm:px-10 sm:py-10">
      <header className="flex items-center gap-3 border-b border-[#263d34]/15 pb-6">
        <span aria-hidden="true" className="flex h-10 w-10 items-center justify-center rounded-full bg-[#263d34] text-xl text-[#f7f5ef]">C.</span>
        <span className="text-sm font-semibold tracking-wide">Chung-Website</span>
      </header>
      <section className="pb-12 pt-16 sm:pb-16 sm:pt-24">
        <p className="text-xs font-semibold tracking-[.2em] text-[#637b6c]">A PLACE FOR OUR EVERYDAY</p>
        <h1 className="mt-5 text-4xl font-semibold leading-tight tracking-tight sm:text-6xl">듣고, 읽고,<br />내 영어로 만들어 가요.</h1>
        <p className="mt-6 text-sm leading-7 text-[#67776e] sm:text-base">좋아하는 팟캐스트를 함께 듣고 영어를 배우는 공간.<br className="hidden sm:block" /> 오늘의 에피소드부터 시작해 보세요.</p>
      </section>
      <nav aria-label="사이트 모음" className="grid gap-5 sm:grid-cols-2">
        {spaces.map(({ href, label, title, subtitle, description, detail, icon: Icon, color, ink }, i) => <Link key={href} href={href} className={`focusable group flex min-h-[340px] flex-col rounded-[26px] p-7 transition hover:-translate-y-1 hover:shadow-lg motion-reduce:transform-none ${color} ${ink}`}>
          <div className="flex items-center justify-between"><span className="text-xs font-bold tracking-[.16em]">0{i + 1} / {label}</span><ArrowUpRight size={22} aria-hidden="true" /></div>
          <Icon className="mb-6 mt-9" size={32} strokeWidth={1.5} aria-hidden="true" />
          <h2 className="text-2xl font-bold tracking-tight">{title}</h2>
          <p className="mt-2 text-xs opacity-75">{subtitle}</p>
          <p className="mb-7 mt-5 text-sm leading-7 opacity-85">{description}</p>
          <p className="mt-auto border-t border-current/20 pt-4 text-xs font-medium">{detail}</p>
        </Link>)}
      </nav>
      <footer className="mt-14 flex flex-wrap justify-between gap-3 border-t border-[#263d34]/15 py-6 text-xs text-[#748279]"><span>Chung-Website</span><span>Hey Tablo · minasue way · In Your Dreams</span></footer>
    </div>
  </main>;
}
