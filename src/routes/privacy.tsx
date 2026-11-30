import { useSeo } from "@/lib/seo";
import { BackLink, Note, Section } from "./support";

export default function Privacy() {
  useSeo({
    title: "プライバシーポリシー - Farst",
    description: "断食タイマーアプリFarstのプライバシーポリシー。取り扱う情報とその利用目的について。",
  });

  return (
    <main className="min-h-screen bg-[#0B1220] text-[#E8ECF4]">
      <div className="mx-auto max-w-2xl px-6 py-14">
        <BackLink />

        <h1 className="text-3xl font-bold">プライバシーポリシー</h1>
        <p className="mt-2 text-sm text-[#6B7385]">最終更新日: 2026年11月30日</p>

        <p className="mt-6 text-[15px] leading-8 text-[#B8C0D0]">
          断食タイマーアプリ「Farst」（以下「本アプリ」）をご利用いただきありがとうございます。
          本アプリを運営する者（以下「開発者」）は、利用者のプライバシーを尊重し、
          次の方針に従って情報を取り扱います。
        </p>

        <Section title="1. 利用者が入力するデータ">
          <p>
            断食の記録、体重、目標設定など、利用者が本アプリに入力したデータは、端末内（アプリの保存領域）に保存されます。
            アカウント登録は不要で、氏名やメールアドレスの入力を求めることはありません。
          </p>
        </Section>

        <Section title="2. 自動的に取得する情報">
          <p>
            本アプリの改善と不具合の修正のため、次のような情報を取得することがあります。
            取得するのは改善に必要な最小限の範囲に限ります。
          </p>
          <li className="ml-5 list-disc">機能の利用状況（どの画面や機能が使われたか など）</li>
          <li className="ml-5 list-disc">クラッシュやエラーの情報</li>
          <li className="ml-5 list-disc">端末の機種、OSのバージョン、アプリのバージョン</li>
          <p>
            これらの情報は、氏名などの利用者を直接特定する情報と結びつけて扱うことはありません。
            また、断食の記録や体重の内容そのものを、この目的で送信することはありません。
          </p>
        </Section>

        <Section title="3. 広告について">
          <p>
            本アプリでは、第三者の広告配信サービスを利用して広告を表示することがあります。
            その場合、広告配信事業者が、広告の表示や効果測定のために端末の広告識別子などの情報を利用することがあります。
          </p>
          <p>
            他社のアプリやウェブサイトをまたいで利用者を追跡する目的で情報を使う場合は、
            iOSの「Appのトラッキング透明性」の仕組みにより、事前に利用者の許可を求めます。
            許可しない場合も、本アプリの機能は制限なく利用できます。
          </p>
        </Section>

        <Section title="4. データの販売・第三者への提供">
          <p>
            開発者は、利用者のデータを販売することはありません。
            上記の分析・広告のためのサービス提供事業者への提供、および法令に基づく場合を除き、
            利用者のデータを第三者へ提供することはありません。
          </p>
        </Section>

        <Section title="5. 通知について">
          <p>
            通知はiOSのローカル通知機能のみを使用します。通知の許可状態は端末内で確認され、
            許可の状態そのものが開発者に送信されることはありません。
          </p>
        </Section>

        <Section title="6. データの保持と削除">
          <p>
            端末内に保存された記録は、アプリの削除またはアプリ内の削除操作により、
            利用者ご自身がいつでも削除できます。アプリを削除すると、端末内のデータはすべて削除されます。
          </p>
          <p>
            利用状況などの情報は、改善の目的に必要な期間だけ保持し、その後は削除または統計情報として処理します。
          </p>
        </Section>

        <Section title="7. 利用者の権利">
          <p>
            開発者が保有する情報について、開示・訂正・削除・利用停止を希望される場合は、
            下記のお問い合わせ先までご連絡ください。法令に従って対応します。
          </p>
        </Section>

        <Section title="8. お子様について">
          <p>
            本アプリは13歳未満の子どもを対象としておらず、子どもから意図的に個人情報を収集することはありません。
          </p>
        </Section>

        <Section title="9. 本ポリシーの変更">
          <p>
            本ポリシーは、アプリの内容変更に伴って更新されることがあります。
            重要な変更がある場合は、このページおよびアプリ内でお知らせします。
          </p>
        </Section>

        <Section title="10. お問い合わせ">
          <p>
            本ポリシーに関するお問い合わせは、
            <a href="mailto:info@dataspark.online" className="text-[#FF9A6B] underline underline-offset-4">
              info@dataspark.online
            </a>
            までお願いします。
          </p>
        </Section>

        <Note>
          Farstは医療アプリではありません。アプリ内の体の状態に関する表示は、断食の経過時間に基づく一般的な知見の目安であり、
          医学的な助言や診断ではありません。
        </Note>

        <footer className="mt-12 border-t border-white/10 pt-8 text-xs text-[#6B7385]">
          <p>© 2026 Farst</p>
        </footer>
      </div>
    </main>
  );
}
