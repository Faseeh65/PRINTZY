"use client";

import { Link } from "@tanstack/react-router";
import { lazy, Suspense, useEffect, useRef, useState } from "react";
import type { GlobeMarker } from "@/components/ui/3d-globe";
import { Button } from "@/components/ui/button";
import { WhatsAppButton } from "@/components/site/sections";
import { ErrorBoundary } from "./ErrorBoundary";
import { images, responsiveImageProps } from "@/data/images";

const Globe3D = lazy(() => import("@/components/ui/3d-globe"));
const internationalMarkers: GlobeMarker[] = [
  {
    lat: 40.7128,
    lng: -74.006,
    src: "https://assets.aceternity.com/avatars/1.webp",
    label: "New York",
  },
  {
    lat: 51.5074,
    lng: -0.1278,
    src: "https://assets.aceternity.com/avatars/2.webp",
    label: "London",
  },
  {
    lat: 35.6762,
    lng: 139.6503,
    src: "https://assets.aceternity.com/avatars/3.webp",
    label: "Tokyo",
  },
  {
    lat: -33.8688,
    lng: 151.2093,
    src: "https://assets.aceternity.com/avatars/4.webp",
    label: "Sydney",
  },
  {
    lat: 48.8566,
    lng: 2.3522,
    src: "https://assets.aceternity.com/avatars/5.webp",
    label: "Paris",
  },
  {
    lat: 28.6139,
    lng: 77.209,
    src: "https://assets.aceternity.com/avatars/6.webp",
    label: "New Delhi",
  },
  {
    lat: 55.7558,
    lng: 37.6173,
    src: "https://assets.aceternity.com/avatars/7.webp",
    label: "Moscow",
  },
  {
    lat: -22.9068,
    lng: -43.1729,
    src: "https://assets.aceternity.com/avatars/8.webp",
    label: "Rio de Janeiro",
  },
  {
    lat: 31.2304,
    lng: 121.4737,
    src: "https://assets.aceternity.com/avatars/9.webp",
    label: "Shanghai",
  },
  {
    lat: 25.2048,
    lng: 55.2708,
    src: "https://assets.aceternity.com/avatars/10.webp",
    label: "Dubai",
  },
  {
    lat: -34.6037,
    lng: -58.3816,
    src: "https://assets.aceternity.com/avatars/11.webp",
    label: "Buenos Aires",
  },
  {
    lat: 1.3521,
    lng: 103.8198,
    src: "https://assets.aceternity.com/avatars/12.webp",
    label: "Singapore",
  },
  {
    lat: 37.5665,
    lng: 126.978,
    src: "https://assets.aceternity.com/avatars/13.webp",
    label: "Seoul",
  },
];

export function InternationalGlobeShowcase() {
  const photo = (
    <img
      src={images.boxes}
      {...responsiveImageProps(images.boxes, "(min-width:1024px) 45vw, 100vw")}
      alt="Printed kraft boxes"
      className="h-full w-full object-cover"
      loading="lazy"
    />
  );
  const host = useRef<HTMLDivElement>(null);
  const [nearby, setNearby] = useState(false);
  useEffect(() => {
    if (!host.current || !("IntersectionObserver" in window)) {
      setNearby(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setNearby(true);
          observer.disconnect();
        }
      },
      { rootMargin: "400px" },
    );
    observer.observe(host.current);
    return () => observer.disconnect();
  }, []);
  return (
    <div className="relative mx-auto min-h-[460px] w-full max-w-7xl overflow-hidden rounded-3xl border border-border/60 bg-navy text-navy-foreground shadow-lift bg-grain">
      <div className="relative z-10 flex flex-col justify-between p-6 sm:p-10 md:p-14 lg:w-[55%]">
        <div>
          <h2 className="text-2xl font-extrabold tracking-tight text-navy-foreground sm:text-4xl lg:text-5xl">
            Custom Packaging Delivered Across the Globe
          </h2>

          <p className="mt-4 text-base text-navy-foreground/85 leading-relaxed sm:text-lg">
            From cafe chains in Dubai and London to cloud kitchens and retail brands worldwide,
            Printzy manufactures and exports brand-consistent cups, food boxes, bags, and custom
            cartons with end-to-end freight coordination.
          </p>
        </div>

        {/* Action buttons */}
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Button asChild size="lg" shimmer>
            <Link to="/quote" search={{ product: undefined }}>
              Request Export Quote
            </Link>
          </Button>
          <WhatsAppButton variant="outlineLight" label="WhatsApp Export Desk" />
        </div>
      </div>

      {/* 3D Globe Container — centered within card */}
      <div
        ref={host}
        className="relative mx-auto h-[400px] w-full sm:h-[460px] lg:absolute lg:inset-y-0 lg:right-0 lg:flex lg:h-full lg:w-[45%] lg:items-center lg:justify-center"
      >
        {nearby ? (
          <ErrorBoundary fallback={photo}>
            <Suspense fallback={photo}>
              <Globe3D
                className="h-full w-full md:h-[520px] md:w-[520px] lg:h-[600px] lg:w-[600px]"
                markers={internationalMarkers}
                config={{
                  atmosphereColor: "#4da6ff",
                  atmosphereIntensity: 20,
                  bumpScale: 5,
                  autoRotateSpeed: 0,
                }}
              />
            </Suspense>
          </ErrorBoundary>
        ) : (
          photo
        )}
      </div>
    </div>
  );
}

// Backward-compatible alias
export const Globe3DDemoThird = InternationalGlobeShowcase;
