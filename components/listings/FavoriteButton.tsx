"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Heart } from "lucide-react";
import { toggleFavorite } from "@/lib/actions/favorites";
import { cn } from "@/lib/utils";

export function FavoriteButton({
  propertyId,
  landId,
  initialFavorited,
  path,
  variant = "icon"
}: {
  propertyId?: string;
  landId?: string;
  initialFavorited: boolean;
  path: string;
  variant?: "icon" | "full";
}) {
  const [favorited, setFavorited] = useState(initialFavorited);
  const [isPending, startTransition] = useTransition();
  const router = useRouter();

  const handleClick = (event: React.MouseEvent) => {
    event.preventDefault();
    event.stopPropagation();
    startTransition(async () => {
      const result = await toggleFavorite({ propertyId, landId, path });
      if (result.status === "unauthenticated") {
        router.push(`/login?callbackUrl=${encodeURIComponent(path)}`);
        return;
      }
      setFavorited(result.status === "added");
    });
  };

  if (variant === "full") {
    return (
      <button
        type="button"
        onClick={handleClick}
        disabled={isPending}
        className={cn(
          "flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold transition-colors disabled:opacity-60",
          favorited ? "border-red-200 bg-red-50 text-red-600" : "border-ice-200 text-navy-950 hover:bg-ice-50"
        )}
        aria-pressed={favorited}
      >
        <Heart size={16} fill={favorited ? "currentColor" : "none"} />
        {favorited ? "Saved" : "Save"}
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={isPending}
      aria-label={favorited ? "Remove from favourites" : "Add to favourites"}
      aria-pressed={favorited}
      className="flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-navy-950 shadow-md backdrop-blur transition-transform hover:scale-105 disabled:opacity-60"
    >
      <Heart size={16} className={favorited ? "text-red-500" : "text-navy-950"} fill={favorited ? "currentColor" : "none"} />
    </button>
  );
}
