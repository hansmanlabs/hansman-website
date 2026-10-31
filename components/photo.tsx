import Image from "next/image";
import type { PhotoSlot } from "@/lib/site";

/**
 * A photo, or a tinted stand-in until one is supplied. The stand-in shows its brief only in development.
 */
export function Photo({
  slot,
  sizes,
  className = "",
  priority = false,
}: {
  slot: PhotoSlot;
  sizes: string;
  className?: string;
  priority?: boolean;
}) {
  if (slot.src) {
    return (
      <div className={`relative overflow-hidden ${className}`}>
        <Image
          src={slot.src}
          alt={slot.alt}
          fill
          sizes={sizes}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : "auto"}
          className="object-cover"
        />
      </div>
    );
  }

  return (
    <div className={`dots relative overflow-hidden bg-black/[0.04] ${className}`} aria-hidden="true">
      {process.env.NODE_ENV === "development" && (
        <p className="absolute inset-x-4 bottom-4 text-xs leading-snug opacity-60">Photo: {slot.note}</p>
      )}
    </div>
  );
}
