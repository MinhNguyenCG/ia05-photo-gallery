import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-linear-to-br from-blue-50 via-slate-50 to-purple-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
      <div className="text-center px-4">
        <h1 className="text-6xl font-bold text-slate-900 dark:text-slate-50 mb-4">
          Photo Gallery
        </h1>
        <p className="text-xl text-slate-600 dark:text-slate-400 mb-8 max-w-2xl mx-auto">
          Explore a beautiful collection of placeholder images from Lorem
          Picsum. Perfect for designers, developers, and anyone who loves
          photography.
        </p>
        <Link
          href="/photos"
          className="inline-flex items-center px-8 py-4 bg-blue-600 text-white text-lg font-semibold rounded-lg hover:bg-blue-700 transition-colors shadow-lg hover:shadow-xl"
        >
          <svg
            className="w-6 h-6 mr-2"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
            />
          </svg>
          Browse Gallery
        </Link>
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto">
          <div className="p-6 bg-white dark:bg-slate-800 rounded-lg shadow">
            <div className="text-3xl mb-2">♾️</div>
            <h3 className="font-semibold text-slate-900 dark:text-slate-50 mb-2">
              Infinite Scroll
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Seamlessly browse hundreds of photos with automatic loading
            </p>
          </div>
          <div className="p-6 bg-white dark:bg-slate-800 rounded-lg shadow">
            <div className="text-3xl mb-2">📱</div>
            <h3 className="font-semibold text-slate-900 dark:text-slate-50 mb-2">
              Responsive
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Beautiful on any device, from mobile to desktop
            </p>
          </div>
          <div className="p-6 bg-white dark:bg-slate-800 rounded-lg shadow">
            <div className="text-3xl mb-2">⚡</div>
            <h3 className="font-semibold text-slate-900 dark:text-slate-50 mb-2">
              Fast & Modern
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Built with Next.js 14 and optimized for performance
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
