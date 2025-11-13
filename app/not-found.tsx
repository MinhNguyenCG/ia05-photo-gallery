import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-slate-50 dark:bg-slate-950 px-6 py-12 text-center">
      <div className="max-w-xl space-y-6">
        <p className="text-sm font-semibold tracking-widest text-blue-500 uppercase">
          404
        </p>
        <h1 className="text-4xl font-bold text-slate-900 dark:text-slate-50">
          Không tìm thấy nội dung bạn yêu cầu
        </h1>
        <p className="text-base text-slate-600 dark:text-slate-400">
          Có thể bức ảnh đã bị xóa hoặc đường link không chính xác. Hãy quay lại
          thư viện để tiếp tục khám phá những tấm hình đẹp từ Lorem Picsum.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <Link
            href="/photos"
            className="inline-flex items-center rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow hover:bg-blue-700 transition"
          >
            ← Về thư viện ảnh
          </Link>
          <Link
            href="/"
            className="inline-flex items-center rounded-lg border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-900 transition"
          >
            Về trang chủ
          </Link>
        </div>
      </div>
    </main>
  );
}
