"use client";

import { useRef, useEffect, useState } from "react";
import { useMotionValueEvent, MotionValue } from "framer-motion";
import { Product } from "@/data/products";

export default function ProductBottleScroll({ 
  product, 
  scrollYProgress 
}: { 
  product: Product, 
  scrollYProgress: MotionValue<number> 
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  
  const isMango = product.id === "mango";
  const frameCount = isMango ? 200 : 120;

  useEffect(() => {
    let isMounted = true;
    const loadedImages: HTMLImageElement[] = [];
    let loadedCount = 0;

    for (let i = 1; i <= frameCount; i++) {
      const img = new Image();
      if (isMango) {
        img.src = `${product.folderPath}/ezgif-frame-${i.toString().padStart(3, '0')}.jpg`;
      } else {
        img.src = `${product.folderPath}/${i}.webp`;
      }
      
      img.onload = () => {
        if (!isMounted) return;
        loadedCount++;
        if (loadedCount === frameCount) {
          setImages(loadedImages);
          // Initial draw
          if (canvasRef.current && loadedImages[0]) {
             drawFrame(0, loadedImages, canvasRef.current.getContext("2d")!, canvasRef.current);
          }
        }
      };
      // fallback in case of load errors for other variants, so it doesn't break
      img.onerror = () => {
        if (!isMounted) return;
        loadedCount++;
      };
      
      loadedImages.push(img);
    }
    return () => { isMounted = false; };
  }, [product, frameCount, isMango]);

  useMotionValueEvent(scrollYProgress, "change", (latest: number) => {
    if (images.length === 0 || !canvasRef.current) return;
    
    // progress is 0 to 1
    const frameIndex = Math.min(
      frameCount - 1,
      Math.floor(latest * frameCount)
    );
    
    requestAnimationFrame(() => {
      if (canvasRef.current && images[frameIndex]) {
        drawFrame(frameIndex, images, canvasRef.current.getContext("2d")!, canvasRef.current);
      }
    });
  });

  const drawFrame = (index: number, imgArray: HTMLImageElement[], ctx: CanvasRenderingContext2D, canvas: HTMLCanvasElement) => {
    const img = imgArray[index];
    if (!img) return;

    // Responsive cover fit matching window bounds
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const scale = Math.max(canvas.width / img.width, canvas.height / img.height);
    const w = img.width * scale;
    const h = img.height * scale;
    const x = canvas.width / 2 - w / 2;
    const y = canvas.height / 2 - h / 2;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, x, y, w, h);
  };

  return (
    <div className="absolute inset-0 w-full h-full -z-10 pointer-events-none flex justify-center items-center overflow-hidden">
      <canvas 
        ref={canvasRef} 
        className="w-full h-full object-contain"
      />
    </div>
  );
}
