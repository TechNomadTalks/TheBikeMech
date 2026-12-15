"use client";

import { useState, useEffect } from "react";
import { 
  X, 
  ChevronLeft, 
  ChevronRight, 
  Camera,
  Filter
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
} from "@/components/ui/dialog";
import { getGalleryImages, type SanityGalleryImage } from "@/sanity/lib/gallery";

const categories = ["All", "Repairs", "Custom Builds", "Before & After", "Shop", "Events"];

export default function GalleryPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [galleryImages, setGalleryImages] = useState<SanityGalleryImage[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    async function fetchGallery() {
      try {
        const images = await getGalleryImages();
        setGalleryImages(images);
        setError(false);
      } catch (error) {
        console.error('Failed to fetch gallery from Sanity:', error);
        setError(true);
      } finally {
        setLoading(false);
      }
    }
    fetchGallery();
  }, [reloadKey]);

  const filteredImages = selectedCategory === "All"
    ? galleryImages
    : galleryImages.filter((img) => img.category === selectedCategory);

  useEffect(() => {
    if (!lightboxOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowLeft") setCurrentImageIndex((prev) => prev === 0 ? filteredImages.length - 1 : prev - 1);
      if (event.key === "ArrowRight") setCurrentImageIndex((prev) => prev === filteredImages.length - 1 ? 0 : prev + 1);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxOpen, filteredImages.length]);

  const openLightbox = (index: number) => {
    setCurrentImageIndex(index);
    setLightboxOpen(true);
  };

  const navigateImage = (direction: "prev" | "next") => {
    setCurrentImageIndex((prev) => {
      if (direction === "prev") {
        return prev === 0 ? filteredImages.length - 1 : prev - 1;
      }
      return prev === filteredImages.length - 1 ? 0 : prev + 1;
    });
  };

  return (
    <div className="py-12 px-4 lg:px-8">
      <div className="container mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <Badge className="bg-[#22c55e]/20 text-[#22c55e] border-[#22c55e]/30 px-4 py-1 mb-4">
            Our Work
          </Badge>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Photo <span className="gradient-text">Gallery</span>
          </h1>
          <p className="text-zinc-400 max-w-2xl mx-auto">
            Browse through our collection of repair work, custom builds, and shop events. 
            See the quality of our workmanship firsthand.
          </p>
        </div>

        {/* Category Filter */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-4">
            <Filter className="w-5 h-5 text-[#22c55e]" />
            <span className="text-white font-medium">Filter by Category</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <Button
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory(category)}
                className={selectedCategory === category ? "btn-primary" : "btn-secondary"}
              >
                {category}
              </Button>
            ))}
          </div>
        </div>

        {/* Gallery Grid */}
        {loading ? (
          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 md:gap-4">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
              <Card key={i} className="glass-card overflow-hidden">
                <div className="aspect-square bg-white/5"></div>
                <div className="p-3">
                  <div className="h-4 bg-white/10 rounded w-3/4"></div>
                </div>
              </Card>
            ))}
          </div>
        ) : error ? (
          <div role="alert" className="glass-card p-8 text-center">
            <h2 className="text-xl font-semibold text-white">The gallery could not be loaded</h2>
            <p className="text-zinc-400 mt-2 mb-5">Please check your connection and try again.</p>
            <Button className="btn-primary" onClick={() => setReloadKey((key) => key + 1)}>
              Retry
            </Button>
          </div>
        ) : galleryImages.length === 0 ? (
          <div className="glass-card p-8 text-center">
            <Camera className="mx-auto mb-4 h-10 w-10 text-zinc-500" />
            <h2 className="text-xl font-semibold text-white">No gallery images yet</h2>
            <p className="text-zinc-400 mt-2">Workshop photos will appear here when added.</p>
          </div>
        ) : filteredImages.length === 0 ? (
          <div className="glass-card p-8 text-center">
            <Camera className="mx-auto mb-4 h-10 w-10 text-zinc-500" />
            <h2 className="text-xl font-semibold text-white">No images in this category</h2>
            <Button className="btn-secondary mt-5" onClick={() => setSelectedCategory("All")}>View All Photos</Button>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 md:gap-4">
              {filteredImages.map((image, index) => (
                <div key={image._id}>
                  <Card className="glass-card glass-card-hover overflow-hidden group">
                    <button
                      type="button"
                      onClick={() => openLightbox(index)}
                      className="w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22c55e]"
                      aria-label={`Open ${image.title || "gallery image"}`}
                    >
                    <div className="aspect-square relative">
                      {image.imageUrl ? (
                        <img 
                          src={image.imageUrl} 
                          alt={image.title || ''}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full bg-white/5 flex items-center justify-center">
                          <Camera className="w-12 h-12 text-zinc-600" />
                        </div>
                      )}
                      <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <span className="text-white text-sm">View Image</span>
                      </div>
                      <Badge className="absolute bottom-3 left-3 bg-black/60 text-white text-xs">
                        {image.category}
                      </Badge>
                    </div>
                    <div className="p-3">
                      <h3 className="font-medium text-white text-sm">{image.title}</h3>
                    </div>
                    </button>
                  </Card>
                </div>
              ))}
          </div>
        )}

        {/* Lightbox */}
        <Dialog open={lightboxOpen} onOpenChange={setLightboxOpen}>
          <DialogContent className="max-w-4xl w-full bg-[#0a0a0a] border-zinc-800 p-0">
            <div className="relative">
              {/* Close button */}
              <button
                onClick={() => setLightboxOpen(false)}
                aria-label="Close gallery"
                className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-black/50 flex items-center justify-center text-white hover:bg-black/70 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Navigation buttons */}
              <button
                onClick={() => navigateImage("prev")}
                aria-label="Previous image"
                className="absolute left-4 top-1/2 -translate-y-1/2 z-10 w-12 h-12 rounded-full bg-black/50 flex items-center justify-center text-white hover:bg-black/70 transition-colors"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button
                onClick={() => navigateImage("next")}
                aria-label="Next image"
                className="absolute right-4 top-1/2 -translate-y-1/2 z-10 w-12 h-12 rounded-full bg-black/50 flex items-center justify-center text-white hover:bg-black/70 transition-colors"
              >
                <ChevronRight className="w-6 h-6" />
              </button>

              {/* Image */}
              <div className="aspect-video image-placeholder bg-zinc-900">
                {filteredImages[currentImageIndex]?.imageUrl ? (
                  <img 
                    src={filteredImages[currentImageIndex].imageUrl || ''} 
                    alt={filteredImages[currentImageIndex]?.title || ''}
                    className="w-full h-full object-contain"
                  />
                ) : (
                  <div className="h-full flex items-center justify-center">
                    <Camera className="w-16 h-16 text-zinc-600" />
                  </div>
                )}
              </div>

              {/* Image info */}
              <div className="p-6">
                <Badge className="bg-[#22c55e]/20 text-[#22c55e] mb-2">
                  {filteredImages[currentImageIndex]?.category}
                </Badge>
                <h2 className="text-xl font-semibold text-white mb-2">
                  {filteredImages[currentImageIndex]?.title}
                </h2>
                <p className="text-zinc-400">
                  {filteredImages[currentImageIndex]?.description}
                </p>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}
