import Image from "next/image";
import { ACADEMY, LINKS } from "./links";

const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nav = [
  { label: "학원소개", href: "#about" },
  { label: "레슨과목", href: "#lessons" },
  { label: "프로그램", href: "#programs" },
  { label: "소식", href: "#news" },
  { label: "오시는 길", href: "#location" },
];

const stats = [
  { num: "1:1", label: "전 과목 개인 레슨" },
  { num: "6", label: "전공 레슨 과목" },
  { num: "2", label: "취미반 · 입시반" },
  { num: "5", label: "명덕역 5번 출구 도보권" },
];

const lessons = [
  {
    no: "01",
    title: "보컬 · 작곡 · 미디",
    body: "개개인의 음색을 분석해 최적의 사운드를 찾아주는 보이스 브랜딩. 레코딩 수업과 작곡·미디까지 나만의 아티스트 포트폴리오를 완성합니다.",
    tags: ["보컬", "작곡", "미디"],
    grad: "from-rose-400 to-orange-300",
    img: `${BASE}/images/mic.jpg`,
  },
  {
    no: "02",
    title: "피아노 · 기타",
    body: "클래식한 기초부터 세련된 재즈 화성까지 아우르는 건반 수업, 기초 코드부터 장르별 화려한 솔로잉까지 선율의 깊이를 더하는 통기타·일렉 수업.",
    tags: ["피아노", "기타"],
    grad: "from-sky-400 to-indigo-400",
    img: `${BASE}/images/keys.jpg`,
  },
  {
    no: "03",
    title: "드럼 · 베이스",
    body: "음악의 심장을 뛰게 하는 탄탄한 그루브와 리듬 섹션 교육. 모든 파트가 모여 실전 무대를 완성하는 비손만의 앙상블 합주로 이어집니다.",
    tags: ["드럼", "베이스", "앙상블"],
    grad: "from-emerald-400 to-teal-400",
    img: `${BASE}/images/drums.jpg`,
  },
];

const values = [
  { en: "Professor", ko: "현직 교수진 밀착 지도", icon: "◎", desc: "입시·오디션·취미까지 실전에서 통하는 프로의 노하우" },
  { en: "Portfolio", ko: "실전 중심 콘텐츠", icon: "↗", desc: "레코딩 수업과 영상 제작으로 나만의 포트폴리오 구축" },
  { en: "Ensemble", ko: "앙상블 합주", icon: "✦", desc: "모든 파트가 하나로 모여 완성하는 실전 무대" },
  { en: "Happiness", ko: "음악의 즐거움", icon: "♥", desc: "취미로도, 꿈으로도 즐거운 음악 생활" },
];

const programs = [
  { cat: "취미", title: "취미반", desc: "처음이어도 괜찮아요. 좋아하는 곡으로 시작하는 즐거운 레슨", grad: "from-amber-300 to-orange-400", img: `${BASE}/images/guitar.jpg` },
  { cat: "입시", title: "입시반", desc: "실용음악과 입시 실기·이론·모의 오디션 집중 준비", grad: "from-violet-400 to-fuchsia-500", img: `${BASE}/images/mixer.jpg` },
  { cat: "공연", title: "정기 발표회", desc: "배운 실력을 무대에서 펼치는 수강생 발표 무대", grad: "from-cyan-400 to-blue-500", img: `${BASE}/images/stage.jpg`, href: LINKS.blog },
  { cat: "영상", title: "레슨 영상", desc: "유튜브에서 수강생 커버·레슨 영상을 만나보세요", grad: "from-red-400 to-rose-500", img: `${BASE}/images/headphones.jpg`, href: LINKS.youtube },
];

const news = [
  { badge: "공지", title: "2027학년도 실용음악과 입시반 모집 안내", date: "2026-11-25" },
  { badge: "공지", title: "겨울방학 취미반 신규 수강생 모집", date: "2026-11-18" },
  { badge: "소식", title: "수강생 정기 발표회 영상 업로드", date: "2026-11-10" },
];

function Icon({ type }: { type: "blog" | "instagram" | "youtube" | "kakao" }) {
  const map = {
    blog: { href: LINKS.blog, label: "블로그", cls: "bg-[#03C75A]", t: "b" },
    instagram: { href: LINKS.instagram, label: "인스타그램", cls: "bg-gradient-to-br from-[#F58529] via-[#DD2A7B] to-[#8134AF]", t: "◎" },
    youtube: { href: LINKS.youtube, label: "유튜브", cls: "bg-[#FF0000]", t: "▶" },
    kakao: { href: LINKS.kakao, label: "카카오톡 상담", cls: "bg-[#FEE500] !text-[#3C1E1E]", t: "TALK" },
  }[type];
  return (
    <a href={map.href} target="_blank" rel="noopener noreferrer" aria-label={map.label} title={map.label}
      className={`${map.cls} flex h-9 w-9 items-center justify-center rounded-full text-[11px] font-bold text-white transition hover:scale-110`}>
      {map.t}
    </a>
  );
}

function More({ href = "#", label = "more" }: { href?: string; label?: string }) {
  const ext = href.startsWith("http");
  return (
    <a href={href} {...(ext ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className="inline-flex items-center gap-1 text-sm font-semibold text-neutral-500 hover:text-neutral-900">
      {label} <span className="text-lg leading-none">+</span>
    </a>
  );
}

function SectionTitle({ en, ko }: { en: string; ko: string }) {
  return (
    <div className="mb-12">
      <p className="text-sm font-semibold uppercase tracking-[0.3em] text-amber-500">{en}</p>
      <h2 className="mt-2 text-3xl font-bold text-neutral-900 md:text-4xl">{ko}</h2>
    </div>
  );
}

export default function Home() {
  return (
    <main className="flex-1 bg-white text-neutral-800">
      {/* Header */}
      <header className="fixed inset-x-0 top-0 z-50 border-b border-neutral-200/70 bg-white/85 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3">
          <a href="#" className="flex shrink-0 items-center gap-2 text-lg font-extrabold text-neutral-900">
            <Image src={`${BASE}/images/logo.png`} alt="" width={36} height={36} className="rounded-full" />
            <span>
            비손<span className="text-amber-500">실용음악</span>
            <span className="ml-1 text-sm font-medium text-neutral-500">명덕학원</span></span>
          </a>
          <nav className="hidden gap-8 text-[15px] font-medium lg:flex">
            {nav.map((n) => (
              <a key={n.href} href={n.href} className="hover:text-amber-500">{n.label}</a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <Icon type="youtube" />
            <Icon type="instagram" />
            <Icon type="blog" />
            <Icon type="kakao" />
            <a href={LINKS.kakao} target="_blank" rel="noopener noreferrer" className="ml-2 hidden rounded-full bg-neutral-900 px-4 py-2 text-sm font-semibold text-white hover:bg-amber-500 sm:block">
              카톡 상담
            </a>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative flex min-h-screen items-center overflow-hidden bg-neutral-950 px-4 text-white">
        <Image src={`${BASE}/images/dials.jpg`} alt="" fill priority className="object-cover opacity-50" />
        <div className="absolute inset-0 bg-gradient-to-r from-neutral-950 via-neutral-950/70 to-transparent" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,rgba(251,191,36,.35),transparent_45%),radial-gradient(circle_at_80%_60%,rgba(168,85,247,.35),transparent_45%),radial-gradient(circle_at_50%_100%,rgba(14,165,233,.25),transparent_50%)]" />
        <div className="absolute inset-0 opacity-10 [background-image:repeating-linear-gradient(90deg,#fff_0_1px,transparent_1px_80px)]" />
        <div className="relative mx-auto w-full max-w-7xl">
          <p className="text-sm uppercase tracking-[0.4em] text-amber-300">Bison Practical Music Academy</p>
          <p className="mt-4 inline-block rounded-full bg-amber-400 px-4 py-1 text-sm font-bold text-neutral-950">🎁 1회 무료 체험 레슨</p>
          <h1 className="mt-6 text-5xl font-extrabold leading-[1.15] md:text-7xl">
            당신의 사운드가
            <br />
            하나의 이야기가 되는 곳
          </h1>
          <p className="mt-6 max-w-xl text-lg text-white/70">
            {ACADEMY.name} — 보컬 · 피아노 · 기타 · 드럼 · 베이스 · 작곡/미디
            <br />
            1:1 개인 레슨으로 취미부터 입시까지 함께합니다.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <a href="#lessons" className="rounded-full bg-amber-400 px-7 py-3 font-semibold text-neutral-950 hover:bg-amber-300">레슨 둘러보기</a>
            <a href={LINKS.kakao} target="_blank" rel="noopener noreferrer" className="rounded-full bg-[#FEE500] px-7 py-3 font-semibold text-[#3C1E1E] hover:brightness-95">💬 카카오톡 상담</a>
            <a href={LINKS.youtube} target="_blank" rel="noopener noreferrer" className="rounded-full border border-white/40 px-7 py-3 font-semibold hover:bg-white/10">▶ 유튜브 채널</a>
          </div>
        </div>
        <a href="#about" className="absolute bottom-8 left-1/2 -translate-x-1/2 text-xs uppercase tracking-[0.3em] text-white/60 animate-bounce">
          scroll down ↓
        </a>
      </section>

      {/* About us */}
      <section id="about" className="mx-auto max-w-7xl px-4 py-28">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-end">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-amber-500">about us</p>
            <h2 className="mt-3 text-3xl font-bold leading-snug text-neutral-900 md:text-5xl">
              Where music and
              <br />
              people are connected.
            </h2>
          </div>
          <p className="text-lg leading-relaxed text-neutral-600">
            대구 명덕역 5번 출구 인근, {ACADEMY.name}은 현직 실용음악과 교수진의 전문적인 안목과 풍부한 현장 경험을 바탕으로, 보컬·기타·베이스·드럼·건반 각 파트의 개성을 하나의 음악으로 빚어내는 종합 실용음악 교육 공간입니다.
            단순한 연주 기술을 넘어, 각 파트가 어우러지는 앙상블의 즐거움을 지향합니다.
          </p>
        </div>
        <a href={LINKS.blog} target="_blank" rel="noopener noreferrer" className="mt-16 block overflow-hidden rounded-2xl shadow-lg">
          <Image src={`${BASE}/images/intro.png`} alt="비손실용음악학원 1회 무료 체험, 전 지점 연습실 24시간 사용 가능" width={966} height={330} className="h-auto w-full" />
        </a>
        <div className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-neutral-200 bg-neutral-200 lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="bg-white p-8">
              <div className="text-5xl font-extrabold text-neutral-900">{s.num}</div>
              <div className="mt-3 text-neutral-500">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Lessons (facilities 01/02/03 style) */}
      <section id="lessons" className="bg-neutral-50 px-4 py-28">
        <div className="mx-auto max-w-7xl">
          <SectionTitle en="lessons" ko="레슨 과목" />
          <div className="space-y-20">
            {lessons.map((l, i) => (
              <div key={l.no} className={`grid items-center gap-10 lg:grid-cols-2 ${i % 2 ? "lg:[&>*:first-child]:order-2" : ""}`}>
                <div className={`relative aspect-[4/3] overflow-hidden rounded-3xl bg-gradient-to-br ${l.grad} shadow-xl`}>
                  <Image src={l.img} alt={l.title} fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-6 left-8 text-7xl font-black text-white/80">{l.no}</div>
                </div>
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.3em] text-neutral-400">lesson {l.no}</p>
                  <h3 className="mt-3 text-3xl font-bold text-neutral-900">{l.title}</h3>
                  <p className="mt-5 text-lg leading-relaxed text-neutral-600">{l.body}</p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {l.tags.map((t) => (
                      <span key={t} className="rounded-full bg-white px-4 py-1.5 text-sm font-medium shadow-sm"># {t}</span>
                    ))}
                  </div>
                  <div className="mt-8"><More href={LINKS.blog} label="자세히 보기" /></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Special for */}
      <section className="mx-auto max-w-7xl px-4 py-28">
        <SectionTitle en="special for" ko="비손실용음악이 특별한 이유" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((v) => (
            <div key={v.en} className="rounded-3xl border border-neutral-200 p-8 transition hover:-translate-y-1 hover:border-amber-400 hover:shadow-lg">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-100 text-2xl text-amber-600">{v.icon}</div>
              <p className="mt-6 text-sm font-semibold uppercase tracking-widest text-amber-500">{v.en}</p>
              <h3 className="mt-1 text-xl font-bold text-neutral-900">{v.ko}</h3>
              <p className="mt-3 text-neutral-500">{v.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* What we do */}
      <section id="programs" className="bg-neutral-950 px-4 py-28 text-white">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-amber-400">what we do</p>
          <h2 className="mt-2 mb-12 text-3xl font-bold md:text-4xl">프로그램</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {programs.map((p) => (
              <a key={p.title} href={p.href ?? "#location"} {...(p.href ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="group overflow-hidden rounded-3xl bg-white/5">
                <div className={`relative aspect-square overflow-hidden bg-gradient-to-br ${p.grad}`}>
                  <Image src={p.img} alt={p.title} fill sizes="(min-width:1024px) 25vw, 50vw" className="object-cover transition duration-500 group-hover:scale-105" />
                </div>
                <div className="p-6">
                  <span className="rounded-full border border-white/30 px-3 py-1 text-xs">{p.cat}</span>
                  <h3 className="mt-4 text-xl font-bold">{p.title}</h3>
                  <p className="mt-2 text-sm text-white/60">{p.desc}</p>
                  <p className="mt-4 text-sm font-semibold text-white/80">more +</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* What's new + SNS */}
      <section id="news" className="mx-auto grid max-w-7xl gap-12 px-4 py-28 lg:grid-cols-[1.4fr_1fr]">
        <div>
          <div className="flex items-end justify-between">
            <SectionTitle en="what's new" ko="학원 소식" />
            <div className="mb-12"><More href={LINKS.blog} label="view all" /></div>
          </div>
          <ul className="divide-y divide-neutral-200 border-y border-neutral-200">
            {news.map((n) => (
              <li key={n.title}>
                <a href={LINKS.blog} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 py-5 hover:text-amber-600">
                  <span className="shrink-0 rounded bg-amber-100 px-2 py-0.5 text-xs font-bold text-amber-700">{n.badge}</span>
                  <span className="flex-1 truncate font-medium">{n.title}</span>
                  <span className="shrink-0 text-sm text-neutral-400">{n.date}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="flex flex-col gap-4">
          <SectionTitle en="follow us" ko="SNS" />
          {[
            { href: LINKS.youtube, label: "YouTube @비손뮤직", sub: "학생 성장 기록 · 전공별 연주 영상", cls: "bg-[#FF0000]" },
            { href: LINKS.instagram, label: "Instagram", sub: "학원 일상 · 공연 소식", cls: "bg-gradient-to-r from-[#F58529] via-[#DD2A7B] to-[#8134AF]" },
            { href: LINKS.blog, label: "Naver Blog", sub: "수강 안내 · 공지사항", cls: "bg-[#03C75A]" },
            { href: LINKS.kakao, label: "KakaoTalk 상담", sub: "1:1 채팅으로 바로 문의", cls: "bg-[#FEE500] !text-[#3C1E1E]" },
          ].map((s) => (
            <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer"
              className={`${s.cls} flex items-center justify-between rounded-2xl px-6 py-5 text-white transition hover:translate-x-1`}>
              <div>
                <div className="text-lg font-bold">{s.label}</div>
                <div className="text-sm text-white/80">{s.sub}</div>
              </div>
              <span className="text-2xl">→</span>
            </a>
          ))}
        </div>
      </section>

      {/* Location */}
      <section id="location" className="bg-neutral-50 px-4 py-24">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 md:flex-row md:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-amber-500">location</p>
            <h2 className="mt-2 text-3xl font-bold text-neutral-900">오시는 길</h2>
            <p className="mt-4 text-lg">{ACADEMY.address}</p>
            <p className="text-neutral-500">🚇 {ACADEMY.nearby}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a href={LINKS.map} target="_blank" rel="noopener noreferrer" className="rounded-full bg-neutral-900 px-7 py-3 font-semibold text-white hover:bg-amber-500">네이버 지도</a>
            {LINKS.phone && (
              <a href={`tel:${LINKS.phone}`} className="rounded-full border border-neutral-300 px-7 py-3 font-semibold hover:bg-white">📞 {LINKS.phone}</a>
            )}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-neutral-900 px-4 py-12 text-sm text-neutral-400">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 md:flex-row">
          <div className="space-y-1">
            <p className="text-base font-bold text-white">{ACADEMY.name}</p>
            <p>주소 : {ACADEMY.address} ({ACADEMY.nearby})</p>
            {LINKS.phone && <p>TEL : {LINKS.phone}</p>}
            <p className="pt-3">© 2026 {ACADEMY.name}. All rights reserved.</p>
          </div>
          <div className="flex gap-2">
            <Icon type="youtube" />
            <Icon type="instagram" />
            <Icon type="blog" />
            <Icon type="kakao" />
          </div>
        </div>
      </footer>
      <a href={LINKS.kakao} target="_blank" rel="noopener noreferrer" aria-label="카카오톡 상담"
        className="fixed bottom-6 right-6 z-50 flex items-center gap-2 rounded-full bg-[#FEE500] px-5 py-3 font-bold text-[#3C1E1E] shadow-2xl transition hover:scale-105">
        💬 카톡 상담
      </a>
    </main>
  );
}
