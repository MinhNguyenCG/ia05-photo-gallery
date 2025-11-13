"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { PicsumPhoto } from "@/types/picsum";
import { fetchPhotos, PAGE_LIMIT } from "@/lib/picsum";
import PhotoGrid from "@/components/photos/PhotoGrid";
import Spinner from "@/components/ui/Spinner";
import ErrorMessage from "@/components/ui/ErrorMessage";
import EndOfList from "@/components/ui/EndOfList";

export default function PhotosPage() {
  const [photos, setPhotos] = useState<PicsumPhoto[]>([]);
  const [page, setPage] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [hasMore, setHasMore] = useState(true);

  // Ref for the sentinel element (intersection observer target)
  const sentinelRef = useRef<HTMLDivElement | null>(null);

  // Function to load more photos
  const loadMore = useCallback(async () => {
    // Guard: don't load if already loading or no more photos
    if (isLoading || !hasMore) return;

    setIsLoading(true);
    setError(null);

    try {
      const newPhotos = await fetchPhotos(page);

      // If we got fewer photos than the page limit, we've reached the end
      if (newPhotos.length === 0 || newPhotos.length < PAGE_LIMIT) {
        setHasMore(false);
      }

      // Append new photos to the existing list
      setPhotos((prev) => [...prev, ...newPhotos]);

      // Increment page for next load
      setPage((prev) => prev + 1);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load photos");
    } finally {
      setIsLoading(false);
    }
  }, [page, isLoading, hasMore]);

  // Initial load on mount
  useEffect(() => {
    loadMore();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // Only run once on mount

  // Setup IntersectionObserver for infinite scroll
  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel) return;

    const observer = new IntersectionObserver(
      (entries) => {
        // If the sentinel is visible and we have more photos to load
        if (entries[0].isIntersecting && hasMore && !isLoading) {
          loadMore();
        }
      },
      {
        root: null, // Use viewport as root
        rootMargin: "100px", // Start loading 100px before reaching the sentinel
        threshold: 0.1,
      }
    );

    observer.observe(sentinel);

    // Cleanup
    return () => {
      observer.disconnect();
    };
  }, [hasMore, isLoading, loadMore]);

  return (
    <main className="min-h-screen bg-slate-50 dark:bg-slate-950">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-slate-900 dark:text-slate-50 mb-2">
            Photo Gallery
          </h1>
          <p className="text-slate-600 dark:text-slate-400">
            Beautiful placeholder images powered by Lorem Picsum
          </p>
        </div>

        {/* Error message */}
        {error && (
          <div className="mb-6">
            <ErrorMessage message={error} onRetry={loadMore} />
          </div>
        )}

        {/* Photo grid */}
        {photos.length > 0 && <PhotoGrid photos={photos} />}

        {/* Loading spinner for initial load */}
        {photos.length === 0 && isLoading && (
          <div className="py-12">
            <Spinner />
          </div>
        )}

        {/* Sentinel element for infinite scroll */}
        <div ref={sentinelRef} className="h-10 my-4" />

        {/* Loading spinner for subsequent loads */}
        {photos.length > 0 && isLoading && (
          <div className="py-8">
            <Spinner />
          </div>
        )}

        {/* End of list message */}
        {!hasMore && photos.length > 0 && <EndOfList />}
      </div>
    </main>
  );
}
