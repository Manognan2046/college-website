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
      className="relative w-screen mt-10 mb-[60px]"
      plugins={[
        Autoplay({
          delay: 4000,
          stopOnInteraction: false,
        }),
      ]}
    >
      {children}
    </Carousel>
  );
}

export function CarouselThings({
  contentProps,
  nextProps,
  prevProps,
  children,
}: {
  contentProps?: React.ComponentProps<"div">;
  nextProps?: React.ComponentProps<typeof CarouselNext>;
  prevProps?: React.ComponentProps<typeof CarouselPrevious>;
  children?: React.ReactNode;
}) {
  return (
    <Carousel
      className="relative w-screen mt-10 mb-[60px]"
      plugins={[
        Autoplay({
          delay: 4000,
          stopOnInteraction: false,
        }),
      ]}
    >
      <CarouselContent {...contentProps}>{children}</CarouselContent>
      <CarouselPrevious
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 bg-black/40 text-white hover:bg-black/60"
        {...prevProps}
      />
      <CarouselNext
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 bg-black/40 text-white hover:bg-black/60"
        {...nextProps}
      />
    </Carousel>
  );
}

export default function HomeCarousel() {
  return (
    <Carousel
      className="relative w-screen mt-10 mb-[60px]"
      plugins={[
        Autoplay({
          delay: 4000,
          stopOnInteraction: false,
        }),
      ]}
    >
      <CarouselContent>
        <CarouselItem>
          <div className="relative w-screen aspect-[16/8]">
            <Image
              src="/img/speaker/speaker.jpg"
              alt="TEDx speaker"
              fill
              className="object-cover"
            />
          </div>
        </CarouselItem>

        <CarouselItem>
          <div className="relative w-screen aspect-[16/8]">
            <Image
              src="/img/speaker/speaker2.jpg"
              alt="TEDx speaker"
              fill
              className="object-cover"
            />
          </div>
        </CarouselItem>
      </CarouselContent>

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black via-black/10 to-transparent" />
      <div className="absolute bottom-10 md:bottom-20 left-[40px] z-10">
        <h2 className="mt-3 text-2xl font-bold text-white md:text-5xl">
          About Us
        </h2>
        <p className="md:mt-6 text-base md:text-lg text-gray-300 max-w-xl"></p>
      </div>

      <CarouselPrevious className="absolute left-4 top-1/2 -translate-y-1/2 z-20 bg-black/40 text-white hover:bg-black/60" />
      <CarouselNext className="absolute right-4 top-1/2 -translate-y-1/2 z-20 bg-black/40 text-white hover:bg-black/60" />
    </Carousel>
  );
}
