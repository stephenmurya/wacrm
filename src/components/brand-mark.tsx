import Image from "next/image";

import { cn } from "@/lib/utils";

/**
 * The Tethr app icon: the white brandmark on the brand-blue tile.
 * Source art lives in `public/brand/`; swap those files to rebrand.
 */
export function BrandMark({
  size = 32,
  className,
}: {
  size?: number;
  className?: string;
}) {
  return (
    <Image
      src="/brand/tethr-icon.png"
      alt="Tethr"
      width={size}
      height={size}
      priority
      className={cn("shrink-0 rounded-lg", className)}
    />
  );
}
