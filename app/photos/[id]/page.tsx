import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";

interface PhotoDetailPageProps {
  params: Promise<{ id: string }>;
}

async function getPhoto(id: string) {
  try {
    const res = await fetch(`https://picsum.photos/id/${id}/info`, {
      next: { revalidate: 60 }, // Cache for 60 seconds
    });

    if (!res.ok) return null;
    return res.json();
  } catch (error) {
    console.error("Error fetching photo:", error);
    return null;
  }
}

export default async function PhotoDetailPage({
  params,
}: PhotoDetailPageProps) {
  const { id } = await params;
  const photo = await getPhoto(id);

  if (!photo) {
    notFound();
  }

  // Define placeholder title & description
  const title = `Photo #${photo.id}`;
  const description = `A beautiful placeholder image captured by ${photo.author}. This image is part of the Lorem Picsum collection, which provides high-quality placeholder images for designers and developers.`;

  return (
    <main className="min-h-screen bg-slate-50 dark:bg-slate-950">
      <div className="container mx-auto px-4 py-6 max-w-4xl">
        {/* Back button */}
        <Link
          href="/photos"
          className="inline-flex items-center text-sm text-blue-600 dark:text-blue-400 hover:underline mb-6"
        >
          <svg
            className="w-4 h-4 mr-1"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 19l-7-7 7-7"
            />
          </svg>
          Back to gallery
        </Link>

        {/* Title */}
        <h1 className="text-3xl font-bold text-slate-900 dark:text-slate-50 mb-6">
          {title}
        </h1>

        {/* Image */}
        <div className="relative w-full aspect-4/3 bg-gray-100 dark:bg-gray-800 rounded-lg overflow-hidden shadow-lg mb-6">
          <Image
            src={photo.download_url}
            alt={title}
            fill
            className="object-cover"
            priority
            sizes="(max-width: 1024px) 100vw, 1024px"
          />
        </div>

        {/* Photo details */}
        <div className="space-y-4 bg-white dark:bg-slate-900 rounded-lg p-6 shadow">
          <div>
            <h2 className="text-sm font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide mb-1">
              Author
            </h2>
            <p className="text-lg text-slate-900 dark:text-slate-50">
              {photo.author}
            </p>
          </div>

          <div>
            <h2 className="text-sm font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide mb-1">
              Original Size
            </h2>
            <p className="text-lg text-slate-900 dark:text-slate-50">
              {photo.width} × {photo.height} pixels
            </p>
          </div>

          <div>
            <h2 className="text-sm font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide mb-1">
              Description
            </h2>
            <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
              {description}
            </p>
          </div>

          <div className="pt-4 border-t border-slate-200 dark:border-slate-700">
            <a
              href={photo.download_url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
            >
              <svg
                className="w-5 h-5 mr-2"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                />
              </svg>
              Download Full Size
            </a>
          </div>
        </div>
      </div>
    </main>
  );
}
