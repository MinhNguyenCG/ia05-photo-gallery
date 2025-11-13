import Image from "next/image";
import Link from "next/link";
import { PicsumPhoto } from "@/types/picsum";

interface PhotoCardProps {
  photo: PicsumPhoto;
}

export default function PhotoCard({ photo }: PhotoCardProps) {
  // Use a smaller thumbnail size for the grid
  const thumbnailUrl = `https://picsum.photos/id/${photo.id}/400/300`;

  return (
    <Link href={`/photos/${photo.id}`} className="block">
      <div className="overflow-hidden bg-white shadow cursor-pointer transition-transform duration-300 ease-out hover:-translate-y-1 hover:shadow-lg">
        <div className="relative w-full aspect-4/3  bg-gray-100">
          <Image
            src={thumbnailUrl}
            alt={`Photo by ${photo.author}`}
            fill
            className="object-cover"
            sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
          />
        </div>
        <div className="px-3 py-2">
          <p className="text-sm text-gray-700 truncate font-medium">
            {photo.author}
          </p>
          <p className="text-xs text-gray-500">
            {photo.width} × {photo.height}
          </p>
        </div>
      </div>
    </Link>
  );
}
