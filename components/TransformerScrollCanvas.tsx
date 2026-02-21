"use client";

import { useEffect, useRef, useState } from "react";
import { MotionValue, useMotionValueEvent } from "framer-motion";

interface Props {
    scrollYProgress: MotionValue<number>;
    totalFrames: number;
    imageFolderPath: string;
}

export default function TransformerScrollCanvas({
    scrollYProgress,
    totalFrames,
    imageFolderPath,
}: Props) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [images, setImages] = useState<HTMLImageElement[]>([]);
    const [isLoaded, setIsLoaded] = useState(false);
    const [currentIndex, setCurrentIndex] = useState(0);

    // Preload Images
    useEffect(() => {
        const loadedImages: HTMLImageElement[] = [];
        let imagesToLoad = totalFrames;

        for (let i = 1; i <= totalFrames; i++) {
            const img = new Image();
            img.src = `${imageFolderPath}/${i}.jpg`;
            img.onload = () => {
                imagesToLoad--;
                if (imagesToLoad === 0) {
                    setIsLoaded(true);
                }
            };
            loadedImages.push(img);
        }
        setImages(loadedImages);
    }, [totalFrames, imageFolderPath]);

    const renderFrame = (index: number) => {
        const canvas = canvasRef.current;
        if (!canvas || images.length === 0) return;

        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        const img = images[index];
        if (!img) return;

        // Handle High-DPI Scaling
        const dpr = window.devicePixelRatio || 1;
        const rect = canvas.getBoundingClientRect();

        canvas.width = rect.width * dpr;
        canvas.height = rect.height * dpr;
        ctx.scale(dpr, dpr);

        // Object-fit: contain logic
        const imgRatio = img.width / img.height;
        const canvasRatio = rect.width / rect.height;

        let drawWidth = rect.width;
        let drawHeight = rect.height;
        let offsetX = 0;
        let offsetY = 0;

        if (imgRatio > canvasRatio) {
            drawHeight = rect.width / imgRatio;
            offsetY = (rect.height - drawHeight) / 2;
        } else {
            drawWidth = rect.height * imgRatio;
            offsetX = (rect.width - drawWidth) / 2;
        }

        ctx.clearRect(0, 0, rect.width, rect.height);
        ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
    };

    // Initial render when images are ready
    useEffect(() => {
        if (isLoaded && images.length > 0) {
            const frameIndex = Math.min(
                totalFrames - 1,
                Math.floor(scrollYProgress.get() * totalFrames)
            );
            setCurrentIndex(frameIndex);
            renderFrame(frameIndex);
        }
    }, [isLoaded, images, totalFrames]);

    useMotionValueEvent(scrollYProgress, "change", (latest) => {
        if (!isLoaded) return;
        const frameIndex = Math.min(
            totalFrames - 1,
            Math.floor(latest * totalFrames)
        );
        if (frameIndex !== currentIndex) {
            setCurrentIndex(frameIndex);
            renderFrame(frameIndex);
        }
    });

    // Handle Resize
    useEffect(() => {
        const handleResize = () => renderFrame(currentIndex);
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, [currentIndex, isLoaded, images]);

    return (
        <div className="relative w-full h-full bg-base-dark">
            <canvas
                ref={canvasRef}
                className="w-full h-full block"
                aria-hidden="true"
            />
            {!isLoaded && (
                <div className="absolute inset-0 flex items-center justify-center bg-base-dark z-50">
                    <div className="flex flex-col items-center space-y-4">
                        <div className="w-12 h-12 border-2 border-accent-metal border-t-transparent rounded-full animate-spin" />
                        <span className="font-headings text-[10px] tracking-[0.3em] text-white/50 uppercase animate-pulse">
                            Initializing Neural Sequence...
                        </span>
                    </div>
                </div>
            )}
        </div>
    );
}
