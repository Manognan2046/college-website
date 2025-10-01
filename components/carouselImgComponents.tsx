"use client";

import Autoplay from "embla-carousel-autoplay";
import Image from "next/image";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

export function CarouselPlay({ children }: { children: React.ReactNode }) {
  return (
    <Carousel
      className="relative w-screen mb-[60px]"
      plugins={[
        Autoplay({
          delay: 4000,
          stopOnInteraction: false,
        }),
      ]}
    >
      {children}

      <CarouselPrevious className="absolute left-4 top-1/2 -translate-y-1/2 z-20 bg-black/40 text-white hover:bg-black/60" />
      <CarouselNext className="absolute right-4 top-1/2 -translate-y-1/2 z-20 bg-black/40 text-white hover:bg-black/60" />
    </Carousel>
  );
}

export function CarouselContainer({
  children,
}: {
  children?: React.ReactNode;
}) {
  return (
    <CarouselContent>{children}</CarouselContent>
  );
}

export function CarouselSlide({
  alt, src,
}: {
  alt: string;
  src: string;
}) {
  return (
    <CarouselItem>
      <div className="relative w-screen aspect-[16/8]">
        <Image
          src={src}
          alt={alt}
          fill
          className="object-cover"
        />
      </div>
    </CarouselItem>
  );
}