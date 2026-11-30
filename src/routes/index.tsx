import { BookOpen, BellOff, Flame, Heart, Lock, ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";

import { useSeo } from "@/lib/seo";

export default function Home() {
  useSeo({
    title: "Farst - ゆるく続ける断食タイマー",
    description:
      "16時間断食を「ゆるく、長く」続けるためのiOSタイマーアプリ、Farstの公式サイト。サポート、プライバシーポリシー、利用規約はこちら。",
  });

  return (
    <main className="min-h-screen bg-[#0B1220] text-[#E8ECF4]">
      <div className="mx-auto max-w-3xl px-6 py-16 sm:py-24">
        {/* Hero */}
        <section className="text-center">
          <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-[22px] bg-gradient-to-br from-[#FF7A45] to-[#FF4D6D] shadow-lg shadow-[#FF4D6D]/30">
            <Flame className="h-10 w-10 text-white" strokeWidth={2.2} />
          </div>
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">Farst</h1>
          <p className="mt-2 text-lg text-[#8B94A7]">ゆるく続ける断食タイマー</p>
          <p className="mx-auto mt-6 max-w-xl leading-8 text-[#B8C0D0]">
            16時間断食（インターミッテント・ファスティング）を「ゆるく、長く」続けるための
            iOSタイマーアプリです。24時間ダイヤルでいまの位置がひと目でわかり、記録はあなたの端末に保存されます。
          </p>
          <p className="mt-4 text-sm text-[#6B7385]">対応: iPhone / iPad（iOS 18以降）</p>
        </section>

        {/* Features */}
        <section className="mt-14 grid gap-4 sm:grid-cols-2">
          <FeatureCard
            icon={<Lock className="h-5 w-5" />}
            title="記録はあなたの端末に"
            body="アカウント登録不要。断食の記録・体重・設定は、あなたの端末に保存されます。"
          />
          <FeatureCard
            icon={<ShieldCheck className="h-5 w-5" />}
            title="データは売りません"
            body="あなたのデータを販売することはありません。アプリの改善に必要な、最小限の情報だけを扱います。"
          />
          <FeatureCard
            icon={<Heart className="h-5 w-5" />}
            title="体調と一緒にふりかえる"
            body="断食の終わりに体調とひとことメモを残せます。カレンダー、連続記録、月ごとのグラフで振り返れます。"
          />
          <FeatureCard
            icon={<BellOff className="h-5 w-5" />}
            title="静かな通知"
            body="お知らせするのは、断食の終了予定時刻と毎日のリマインダーだけ。それ以上アプリから話しかけません。"
          />
        </section>

        {/* Links */}
        <section className="mt-14">
          <h2 className="text-center text-sm font-semibold tracking-widest text-[#8B94A7]">
            サポート情報
          </h2>
          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            <PageLink to="/support" icon={<BookOpen className="h-5 w-5" />} title="サポート" body="よくある質問とお問い合わせ" />
            <PageLink to="/privacy" icon={<ShieldCheck className="h-5 w-5" />} title="プライバシーポリシー" body="データの取り扱いについて" />
            <PageLink to="/terms" icon={<Lock className="h-5 w-5" />} title="利用規約" body="アプリのご利用にあたって" />
          </div>
        </section>

        <footer className="mt-16 border-t border-white/10 pt-8 text-center text-xs text-[#6B7385]">
          <p>
            Farstは医療アプリではありません。断食は体調と相談しながら、無理のない範囲で行ってください。
          </p>
          <p className="mt-2">© 2026 Farst</p>
        </footer>
      </div>
    </main>
  );
}

function FeatureCard({ icon, title, body }: { icon: React.ReactNode; title: string; body: string }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
      <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-lg bg-[#FF7A45]/15 text-[#FF7A45]">
        {icon}
      </div>
      <h3 className="font-semibold text-white">{title}</h3>
      <p className="mt-1 text-sm leading-6 text-[#B8C0D0]">{body}</p>
    </div>
  );
}

function PageLink({ to, icon, title, body }: { to: string; icon: React.ReactNode; title: string; body: string }) {
  return (
    <Link
      to={to}
      className="group rounded-2xl border border-white/10 bg-white/[0.04] p-5 transition-colors hover:border-[#FF7A45]/40 hover:bg-[#FF7A45]/[0.06]"
    >
      <div className="mb-3 text-[#FF7A45]">{icon}</div>
      <h3 className="font-semibold text-white group-hover:text-[#FF9A6B]">{title}</h3>
      <p className="mt-1 text-sm text-[#8B94A7]">{body}</p>
    </Link>
  );
}
