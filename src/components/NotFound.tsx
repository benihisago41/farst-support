import { Link } from "react-router-dom";

export function NotFound() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#0B1220]">
      <div className="text-center">
        <h1 className="mb-4 text-4xl font-bold text-white">404</h1>
        <p className="mb-4 text-xl text-[#8B94A7]">ページが見つかりません</p>
        <Link to="/" className="text-[#FF9A6B] underline hover:text-[#FF7A45]">
          ホームへ戻る
        </Link>
      </div>
    </div>
  );
}
