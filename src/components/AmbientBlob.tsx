import React, { useEffect, useRef, useState } from "react";

export default function AmbientBlob() {
  const blobRef = useRef<HTMLDivElement | null>(null);

  const targetX = useRef(0);
  const targetY = useRef(0);
  const currentX = useRef(0);
  const currentY = useRef(0);

  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      const mobile =
        window.innerWidth < 1024 ||
        !window.matchMedia("(hover: hover)").matches;

      setIsMobile(mobile);
    };

    checkMobile();

    window.addEventListener("resize", checkMobile);

    return () => {
      window.removeEventListener("resize", checkMobile);
    };
  }, []);

  useEffect(() => {
    if (isMobile) {
      return;
    }

    targetX.current = window.innerWidth / 2;
    targetY.current = window.innerHeight / 2;

    currentX.current = targetX.current;
    currentY.current = targetY.current;

    const handleMouseMove = (e: MouseEvent) => {
      targetX.current = e.clientX;
      targetY.current = e.clientY;
    };

    window.addEventListener("mousemove", handleMouseMove);

    let animationId: number;

    const updatePhysics = () => {
      if (!blobRef.current) {
        animationId = requestAnimationFrame(updatePhysics);
        return;
      }

      const dx = targetX.current - currentX.current;
      const dy = targetY.current - currentY.current;

      currentX.current += dx * 0.08;
      currentY.current += dy * 0.08;

      blobRef.current.style.transform = `translate3d(
        ${currentX.current - 210}px,
        ${currentY.current - 210}px,
        0
      )`;

      animationId = requestAnimationFrame(updatePhysics);
    };

    animationId = requestAnimationFrame(updatePhysics);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(animationId);
    };
  }, [isMobile]);

  return (
    <div className="fixed inset-0 pointer-events-none select-none z-1 overflow-hidden mix-blend-screen">
      {isMobile ? (
        <div
          className="absolute w-105 h-105 rounded-full bg-[radial-gradient(circle_at_center,rgba(123,94,167,0.18)_0%,rgba(220,20,60,0.06)_45%,transparent_70%)] blur-[80px]"
          style={{
            top: "35%",
            left: "50%",
            transform: "translate(-50%, -50%)",
          }}
        />
      ) : (
        <div
          ref={blobRef}
          className="absolute w-105 h-105 rounded-full bg-[radial-gradient(circle_at_center,rgba(123,94,167,0.18)_0%,rgba(220,20,60,0.06)_45%,transparent_70%)] blur-[80px] will-change-transform"
          style={{
            left: 0,
            top: 0,
            transform: "translate3d(-1000px, -1000px, 0)",
          }}
        />
      )}
    </div>
  );
}