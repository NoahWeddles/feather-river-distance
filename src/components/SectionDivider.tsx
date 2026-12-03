import { useEffect, useRef } from "react";

const SPACING = 30; // distance between dots
const DOT_SIZE = 3.6; // dot radius
const MOUSE_RADIUS = 100; // how close the mouse must be to affect dots
const PUSH = 20; // how far dots move away
const GRAY = "#484848"; // resting dot color

export default function SectionDivider() {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        const ctx = canvas?.getContext("2d");
        if (!canvas || !ctx) return;

        const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const mouse = { x: -9999, y: -9999 };
        let dots: { homeX: number; homeY: number; x: number; y: number; glow: number }[] = [];
        let width = 0;
        let height = 0;
        let frame = 0;

        /* Size the canvas and rebuild the dot grid */
        const resize = () => {
            const ratio = window.devicePixelRatio || 1;
            width = canvas.clientWidth;
            height = canvas.clientHeight;
            canvas.width = width * ratio;
            canvas.height = height * ratio;
            ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

            dots = [];
            for (let y = SPACING / 2; y < height; y += SPACING) {
                for (let x = SPACING / 2; x < width; x += SPACING) {
                    dots.push({ homeX: x, homeY: y, x, y, glow: 0 });
                }
            }
        };

        const draw = () => {
            ctx.clearRect(0, 0, width, height);
            const blue = getComputedStyle(canvas).color; // from text-blue-500

            for (const dot of dots) {
                const dx = dot.homeX - mouse.x;
                const dy = dot.homeY - mouse.y;
                const distance = Math.hypot(dx, dy);
                let targetX = dot.homeX;
                let targetY = dot.homeY;

                if (distance > 0 && distance < MOUSE_RADIUS) {
                    const force = (1 - distance / MOUSE_RADIUS) * PUSH;
                    targetX += (dx / distance) * force;
                    targetY += (dy / distance) * force;
                }

                /* Ease toward the target for smooth movement */
                dot.x += (targetX - dot.x) * 0.15;
                dot.y += (targetY - dot.y) * 0.15;

                /* Closer to the mouse means more blue */
                const targetGlow = Math.max(0, 1 - distance / MOUSE_RADIUS);
                dot.glow += (targetGlow - dot.glow) * 0.15;

                ctx.beginPath();
                ctx.arc(dot.x, dot.y, DOT_SIZE, 0, Math.PI * 2);

                /* Gray base with blue layered on top */
                ctx.globalAlpha = 1;
                ctx.fillStyle = GRAY;
                ctx.fill();
                ctx.globalAlpha = dot.glow;
                ctx.fillStyle = blue;
                ctx.fill();
                ctx.globalAlpha = 1;
            }

            frame = requestAnimationFrame(draw);
        };

        const handleMove = (event: PointerEvent) => {
            if (reduceMotion) return;
            const rect = canvas.getBoundingClientRect();
            mouse.x = event.clientX - rect.left;
            mouse.y = event.clientY - rect.top;
        };

        const handleLeave = () => {
            mouse.x = -9999;
            mouse.y = -9999;
        };

        const observer = new ResizeObserver(resize);
        observer.observe(canvas);
        canvas.addEventListener("pointermove", handleMove);
        canvas.addEventListener("pointerleave", handleLeave);
        resize();
        draw();

        return () => {
            cancelAnimationFrame(frame);
            observer.disconnect();
            canvas.removeEventListener("pointermove", handleMove);
            canvas.removeEventListener("pointerleave", handleLeave);
        };
    }, []);

    return (
        <div className="h-45 bg-[#151515]">
            <canvas ref={canvasRef} aria-hidden="true" className="block h-full w-full text-blue-500" />
        </div>
    );
}