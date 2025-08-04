import { memo } from "react";
import { ImageData } from "../../types";
import { cn } from "../../utils";
import LazyImage from "./LazyImage";

interface ImageCardProps extends ImageData {
  className?: string;
}

const ImageCard = memo<ImageCardProps>(
  ({ src, alt, rotation, top, className }) => (
    <div
      className={cn(
        "relative h-64 w-40 origin-bottom transform overflow-hidden rounded-xl shadow-lg transition-transform duration-300 hover:scale-105 sm:h-96 sm:w-64",
        rotation,
        top,
        className
      )}
    >
      <LazyImage src={src} alt={alt} className="h-full w-full" />
    </div>
  )
);

ImageCard.displayName = "ImageCard";

export default ImageCard;
