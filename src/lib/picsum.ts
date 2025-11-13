import { PicsumPhoto } from "@/types/picsum";

const PAGE_LIMIT = 20;

export async function fetchPhotos(page: number): Promise<PicsumPhoto[]> {
  const res = await fetch(`/api/photos?page=${page}&limit=${PAGE_LIMIT}`);
  if (!res.ok) throw new Error("Failed to load photos");
  const data = await res.json();
  return data.photos;
}

export async function fetchPhotoById(id: string): Promise<PicsumPhoto> {
  const res = await fetch(`/api/photos/${id}`);
  if (!res.ok) throw new Error("Failed to load photo details");
  const data = await res.json();
  return data.photo;
}

export { PAGE_LIMIT };
