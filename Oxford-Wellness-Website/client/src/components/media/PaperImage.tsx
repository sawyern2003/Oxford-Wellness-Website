import { useEffect, useState, type ImgHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

/** Knock a scanned paper background out of a painting, leaving the pigment. */
function usePaperMatte(src: string): string {
  const [matted, setMatted] = useState(src);

  useEffect(() => {
    let cancelled = false;
    const image = new Image();
    image.decoding = "async";
    image.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = image.naturalWidth;
      canvas.height = image.naturalHeight;
      const context = canvas.getContext("2d", { willReadFrequently: true });
      if (!context || cancelled) return;
      context.drawImage(image, 0, 0);
      const frame = context.getImageData(0, 0, canvas.width, canvas.height);
      const { data, width, height } = frame;
      const at = (x: number, y: number) => (y * width + x) * 4;
      const corners = [at(2, 2), at(width - 3, 2), at(2, height - 3), at(width - 3, height - 3)];
      if (corners.some((index) => data[index + 3] < 200)) return;
      const paper = [0, 1, 2].map(
        (channel) => corners.reduce((sum, index) => sum + data[index + channel], 0) / corners.length,
      );
      if ((paper[0] + paper[1] + paper[2]) / 3 < 210) return;
      for (let index = 0; index < data.length; index += 4) {
        const distance = Math.hypot(
          data[index] - paper[0],
          data[index + 1] - paper[1],
          data[index + 2] - paper[2],
        );
        if (distance < 26) data[index + 3] = 0;
        else if (distance < 46) data[index + 3] = Math.round(((distance - 26) / 20) * data[index + 3]);
      }
      context.putImageData(frame, 0, 0);
      try {
        const next = canvas.toDataURL("image/png");
        if (!cancelled) setMatted(next);
      } catch {
        // A tainted canvas keeps the original painting.
      }
    };
    image.src = src;
    return () => {
      cancelled = true;
    };
  }, [src]);

  return matted;
}

export default function PaperImage({ className, src, ...props }: ImgHTMLAttributes<HTMLImageElement>) {
  const source = typeof src === "string" ? src : "";
  const painted = usePaperMatte(source);
  const knockedOut = painted !== source;

  return (
    <img
      {...props}
      src={painted || source}
      className={cn(className, knockedOut ? undefined : "mix-blend-multiply")}
    />
  );
}
