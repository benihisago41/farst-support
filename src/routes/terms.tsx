import { useSeo } from "@/lib/seo";
import { BackLink, Section } from "./support";

export default function Terms() {
  useSeo({
    title: "利用規約 - Farst",
    description: "断食タイマーアプリFarstの利用規約。",
  });

  return (
    <main className="min-h-screen bg-[#0B1220] text-[#E8ECF4]">
      <div className="mx-auto max-w-2xl px-6 py-14">
        <BackLink />

        <h1 className="text-3xl font-bold">利用規約</h1>
        <p className="mt-2 text-sm text-[#6B7385]">最終更新日: 2026年11月30日</p>

        <p className="mt-6 text-[15px] leading-8 text-[#B8C0D0]">
          本利用規約は、断食タイマーアプリ「Farst」（以下「本アプリ」）の利用条件を定めるものです。
          本アプリをダウンロードまたは使用した時点で、本規約に同意したものとみなされます。
        </p>

        <Section title="1. ライセンス">
          <p>
            開発者は、利用者に対し、本アプリを個人の非営利の目的で使用するための、
            非独占的かつ譲渡不能な無償のライセンスを付与します。本アプリの一部を複製、改変、
            再配布、リバースエンジニアリングすることはできません（法令で認められる場合を除く）。
          </p>
        </Section>

        <Section title="2. 利用者のデータ">
          <p>
            本アプリに入力された記録・体重・設定などのデータは、利用者の端末内に保存されます。
            利用状況などの情報の取り扱いは、別途定めるプライバシーポリシーに従います。
            端末の故障、紛失、アプリの削除などによるデータの消失について、開発者は責任を負いません。
          </p>
        </Section>

        <Section title="3. 医療上の注意">
          <p>
            本アプリは医療機器ではなく、医学的な診断・治療・予防を目的としたものではありません。
            アプリ内に表示される体の状態に関する情報は、断食の経過時間に基づく一般的な知見の目安であり、
            利用者個人の実際の体の状態を測定・保証するものではありません。
          </p>
          <p>
            断食の実施は、利用者ご自身の責任において、体調と相談しながら無理のない範囲で行ってください。
            持病のある方、妊娠中・授乳中の方、服薬中の方は、開始前に医師にご相談ください。
          </p>
        </Section>

        <Section title="4. 禁止事項">
          <p>次の行為を禁止します。</p>
          <li className="ml-5 list-disc">法令または公序良俗に違反する行為</li>
          <li className="ml-5 list-disc">本アプリの逆コンパイル、改変、解析による競合製品の作成</li>
          <li className="ml-5 list-disc">その他、本アプリの適正な運営を妨げる行為</li>
        </Section>

        <Section title="5. 免責事項">
          <p>
            本アプリは現状有姿で提供され、開発者は本アプリの利用または利用不能により生じた
            いかなる損害についても、法律上可能な限りにおいて責任を負いません。
            断食に関連して生じた健康上の問題についても、開発者は責任を負いません。
          </p>
        </Section>

        <Section title="6. 価格と課金">
          <p>
            本アプリは現在、無料で提供されています。アプリ内課金やサブスクリプションはありません。
          </p>
        </Section>

        <Section title="7. 規約の変更">
          <p>
            開発者は必要と判断した場合、本規約を変更できます。変更後の規約は、
            このページに掲載された時点で効力を生じるものとします。
          </p>
        </Section>

        <Section title="8. お問い合わせ">
          <p>
            本規約に関するお問い合わせは、
            <a href="mailto:info@dataspark.online" className="text-[#FF9A6B] underline underline-offset-4">
              info@dataspark.online
            </a>
            までお願いします。
          </p>
        </Section>

        <footer className="mt-12 border-t border-white/10 pt-8 text-xs text-[#6B7385]">
          <p>© 2026 Farst</p>
        </footer>
      </div>
    </main>
  );
}
