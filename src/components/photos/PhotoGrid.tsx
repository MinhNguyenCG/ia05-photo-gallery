import { PicsumPhoto } from "@/types/picsum";
import PhotoCard from "./PhotoCard";

interface PhotoGridProps {
  photos: PicsumPhoto[];
}

export default function PhotoGrid({ photos }: PhotoGridProps) {
  return (
    <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-4">
      {photos.map((photo) => (
        <PhotoCard key={photo.id} photo={photo} />
      ))}
    </div>
  );
}
