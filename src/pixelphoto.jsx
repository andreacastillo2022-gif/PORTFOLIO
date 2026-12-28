
import { useEffect, useRef } from "react";

function PixelPhoto({ src, pixelSize = 8, className = "" }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    const img = new Image();

    img.src = src;

    img.onload = () => {
      const width = img.naturalWidth;
      const height = img.naturalHeight;

      canvas.width = width;
      canvas.height = height;

      const smallCanvas = document.createElement("canvas");
      const smallCtx = smallCanvas.getContext("2d");

      smallCanvas.width = Math.max(1, Math.ceil(width / pixelSize));
      smallCanvas.height = Math.max(1, Math.ceil(height / pixelSize));

      smallCtx.imageSmoothingEnabled = true;
      smallCtx.drawImage(
        img,
        0,
        0,
        smallCanvas.width,
        smallCanvas.height
      );

      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(
        smallCanvas,
        0,
        0,
        smallCanvas.width,
        smallCanvas.height,
        0,
        0,
        width,
        height
      );
    };

  }, [src, pixelSize]);

  return (
    <canvas
      ref={canvasRef}
      className={className}
      role="img"
      aria-label="Foto con efecto pixelado"
    />
  );
}

export default PixelPhoto;
