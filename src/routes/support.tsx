import { Link } from "react-router-dom";

import { useSeo } from "@/lib/seo";
import { ArrowLeft, Mail } from "lucide-react";

export default function Support() {
  useSeo({
    title: "サポート - Farst",
    description: "断食タイマーアプリFarstのサポートページ。お問い合わせの方法と、問い合わせに役立つ情報のご案内。",
  });

  return (
    <main className="min-h-screen bg-[#0B1220] text-[#E8ECF4]">
      <div className="mx-auto max-w-2xl px-6 py-14">
        <BackLink />

        <h1 className="text-3xl font-bold">サポート</h1>
        <p className="mt-3 text-[#B8C0D0]">
          Farst（iOS版）のご利用ありがとうございます。使い方の質問、不具合のご報告、ご意見は下記の連絡先までお願いします。
        </p>

        <Section title="お問い合わせ">
          <a
            href="mailto:info@dataspark.online"
            className="inline-flex items-center gap-2 rounded-xl bg-[#FF7A45]/15 px-4 py-3 font-semibold text-[#FF9A6B] transition-colors hover:bg-[#FF7A45]/25"
          >
            <Mail className="h-4 w-4" />
            info@dataspark.online
          </a>
        </Section>

        <Section title="お問い合わせの際にありますと助かる情報">
          <Bullet>アプリのバージョン（プロフィールタブの「アプリ情報」で確認できます）</Bullet>
          <Bullet>iPhone / iPadの機種とiOSのバージョン</Bullet>
          <Bullet>発生した問題の内容と、可能であればスクリーンショット</Bullet>
        </Section>

        <Section title="よくある質問">
          <Faq
            q="記録したデータはどこに保存されますか？"
            a="断食の記録・体重・設定は、端末内（アプリの保存領域）に保存されます。アカウント登録は不要です。利用状況などの情報の扱いについては、プライバシーポリシーをご覧ください。"
          />
          <Faq
            q="機種変更のとき、データを引き継げますか？"
            a="現在のバージョンでは、記録は端末内にのみ保存されるため、機種変更時の自動引き継ぎには対応していません。引き継ぎの方法については、今後のアップデートでお知らせする予定です。"
          />
          <Faq
            q="通知が届きません"
            a="iOSの「設定」→「通知」→「Farst」で通知が許可されているかご確認ください。アプリ内のプロフィールタブで通知をオンにすると、断食の終了予定時刻と毎日のリマインダーを予約します。"
          />
          <Faq
            q="誤って記録を編集・削除してしまいました"
            a="履歴の記録をタップすると時刻を編集できます。削除は確認ダイアログのあとに行われ、取り消すことができません。"
          />
        </Section>

        <Note>
          Farstは医療アプリではありません。断食は体調と相談しながら、無理のない範囲で行ってください。
          持病のある方、妊娠中・授乳中の方は、開始前に医師にご相談ください。
        </Note>

        <footer className="mt-12 border-t border-white/10 pt-8 text-xs text-[#6B7385]">
          <p>© 2026 Farst</p>
        </footer>
      </div>
    </main>
  );
}

export function BackLink() {
  return (
    <Link to="/" className="mb-8 inline-flex items-center gap-1.5 text-sm text-[#8B94A7] hover:text-white">
      <ArrowLeft className="h-4 w-4" />
      ホーム
    </Link>
  );
}

export function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-10">
      <h2 className="text-lg font-bold text-white">{title}</h2>
      <div className="mt-4 space-y-3 text-[15px] leading-7 text-[#B8C0D0]">{children}</div>
    </section>
  );
}

function Bullet({ children }: { children: React.ReactNode }) {
  return <li className="ml-5 list-disc">{children}</li>;
}

function Faq({ q, a }: { q: string; a: string }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
      <p className="font-semibold text-white">{q}</p>
      <p className="mt-2 text-sm leading-7">{a}</p>
    </div>
  );
}

export function Note({ children }: { children: React.ReactNode }) {
  return (
    <p className="mt-10 rounded-xl border border-[#FF7A45]/25 bg-[#FF7A45]/[0.07] p-4 text-sm leading-7 text-[#D8DEE9]">
      {children}
    </p>
  );
}
