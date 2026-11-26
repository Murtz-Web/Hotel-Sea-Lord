import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { GALLERY_PHOTOS, type GalleryPhoto } from '../../data/hotelData';
import { ResilientImage } from '../ResilientImage';

type GalleryCategory = 'All' | GalleryPhoto['category'];

const CATEGORIES: GalleryCategory[] = [
  'All',
  'Rooms',
  'Hotel & Reception',
  'Banquet & Conference',
];

export function GalleryPage() {
  const [selectedCategory, setSelectedCategory] = useState<GalleryCategory>('All');
  const [activePhotoIndex, setActivePhotoIndex] = useState<number | null>(null);

  const visiblePhotos = GALLERY_PHOTOS.filter((photo) =>
    selectedCategory === 'All' ? true : photo.category === selectedCategory
  );

  useEffect(() => {
    if (activePhotoIndex === null) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActivePhotoIndex(null);
      } else if (event.key === 'ArrowRight') {
        setActivePhotoIndex((idx) => (idx === null ? null : (idx + 1) % visiblePhotos.length));
      } else if (event.key === 'ArrowLeft') {
        setActivePhotoIndex((idx) =>
          idx === null ? null : (idx - 1 + visiblePhotos.length) % visiblePhotos.length
        );
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activePhotoIndex, visiblePhotos.length]);

  const activePhoto = activePhotoIndex !== null ? visiblePhotos[activePhotoIndex] ?? null : null;

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <div className="flex flex-col justify-between gap-5 border-b border-[#E6DFD7] pb-7 md:flex-row md:items-end">
        <div>
          <p className="text-sm font-semibold text-[#A61C24]">Photo Gallery</p>
          <h1 className="mt-1 font-serif text-3xl font-bold tracking-tight text-[#1A1615] sm:text-4xl">
            Photos of Hotel Sea Lord
          </h1>
        </div>

        <div
          role="group"
          aria-label="Filter gallery photos by space"
          className="inline-flex flex-wrap gap-1 self-start rounded-lg border border-[#E6DFD7] bg-[#F3EFEA] p-1 md:self-end"
        >
          {CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => {
                setSelectedCategory(category);
                setActivePhotoIndex(null);
              }}
              aria-pressed={selectedCategory === category}
              className={`min-h-[40px] rounded-md px-3.5 py-2 text-sm font-medium transition-colors whitespace-nowrap ${
                selectedCategory === category
                  ? 'bg-white text-[#A61C24] shadow-sm font-semibold'
                  : 'text-[#574E4A] hover:text-[#1A1615]'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Photo Grid */}
      <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {visiblePhotos.map((photo, index) => (
          <figure
            key={photo.id}
            className="group overflow-hidden rounded-xl border border-[#E6DFD7] bg-white"
          >
            <button
              type="button"
              onClick={() => setActivePhotoIndex(index)}
              aria-label={`View larger photo: ${photo.title}`}
              className="relative block aspect-[4/3] w-full overflow-hidden bg-[#F3EFEA] text-left"
            >
              <ResilientImage
                src={photo.src}
                alt={photo.alt}
                fallbackTitle={photo.title}
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
              />
              <span
                aria-hidden="true"
                className="absolute right-3 bottom-3 inline-flex h-9 w-9 items-center justify-center rounded-md bg-black/65 text-white opacity-90 transition-opacity group-hover:opacity-100"
              >
                <Expand className="h-4 w-4" />
              </span>
            </button>
            <figcaption className="flex items-center justify-between gap-2 px-4 py-3">
              <h2 className="font-serif text-base font-semibold text-[#1A1615]">{photo.title}</h2>
              <span className="text-xs text-[#574E4A] whitespace-nowrap">{photo.category}</span>
            </figcaption>
          </figure>
        ))}
      </div>

      {/* Accessible Lightbox Modal */}
      {activePhoto && activePhotoIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-photo-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          onClick={() => setActivePhotoIndex(null)}
        >
          <div
            className="relative w-full max-w-4xl overflow-hidden rounded-xl border border-white/15 bg-[#1B1213] text-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 border-b border-white/10 px-5 py-3.5">
              <div>
                <p className="text-xs text-[#E8C58E] tabular-nums">
                  {activePhoto.category} · {activePhotoIndex + 1} / {visiblePhotos.length}
                </p>
                <h2 id="lightbox-photo-title" className="font-serif text-lg font-semibold">
                  {activePhoto.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setActivePhotoIndex(null)}
                aria-label="Close photo lightbox"
                className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-white/20 text-white transition-colors hover:bg-white/10"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="relative aspect-[16/10] bg-black">
              <ResilientImage
                src={activePhoto.src}
                alt={activePhoto.alt}
                fallbackTitle={activePhoto.title}
                className="h-full w-full object-contain"
              />
            </div>

            {visiblePhotos.length > 1 && (
              <div className="flex items-center justify-end gap-2 px-5 py-3.5">
                <button
                  type="button"
                  onClick={() =>
                    setActivePhotoIndex(
                      (activePhotoIndex - 1 + visiblePhotos.length) % visiblePhotos.length
                    )
                  }
                  aria-label="Previous photo"
                  className="inline-flex min-h-[40px] items-center gap-1 rounded-md border border-white/20 px-3 py-2 text-sm font-medium text-white hover:bg-white/10"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  Previous
                </button>
                <button
                  type="button"
                  onClick={() => setActivePhotoIndex((activePhotoIndex + 1) % visiblePhotos.length)}
                  aria-label="Next photo"
                  className="inline-flex min-h-[40px] items-center gap-1 rounded-md border border-white/20 px-3 py-2 text-sm font-medium text-white hover:bg-white/10"
                >
                  Next
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
