import { useEffect, useRef } from "react";
import WebGLFluidEnhanced from "webgl-fluid-enhanced";

export default function CustomCursor() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let simulation;
    let handleMouseMove;
    let handleClick;
    let handleDoubleClick;
    let currentTheme = null;

    // White/Cream sections: Heavy Gold + Secondary Black + subtle attraction colors
    const LIGHT_SECTION_PALETTE = [
      "#c49a50", // Theme Gold (dominant)
      "#c49a50",
      "#d4af37", // Rich Gold
      "#1a1d22", // Theme Secondary Black (dominant)
      "#1a1d22",
      "#f4673a", // Theme Accent
      "#8b5cf6", // Attraction Violet
      "#10b981", // Attraction Emerald
    ];

    // Dark sections: Heavy Gold + Primary Cream + subtle attraction colors
    const DARK_SECTION_PALETTE = [
      "#c49a50", // Theme Gold (dominant)
      "#c49a50",
      "#e5c17b", // Soft Gold
      "#fbf9f6", // Theme Primary Cream (dominant)
      "#fbf9f6",
      "#f4673a", // Theme Accent
      "#d946ef", // Attraction Magenta
      "#34d399", // Attraction Mint
    ];

    const isOverBackgroundImage = (el) => {
      let current = el;
      while (current && current !== document.body) {
        const bg = window.getComputedStyle(current).backgroundImage;
        if (bg && bg !== "none" && bg.includes("url(")) {
          return true;
        }
        current = current.parentElement;
      }
      return false;
    };

    const isDarkBackground = (el) => {
      let current = el;
      while (current && current !== document.documentElement) {
        const bg = window.getComputedStyle(current).backgroundColor;
        const match = bg.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?\)/);
        if (match) {
          const alpha = match[4] !== undefined ? parseFloat(match[4]) : 1;
          if (alpha > 0.1) {
            const r = parseInt(match[1], 10);
            const g = parseInt(match[2], 10);
            const b = parseInt(match[3], 10);
            const luminance = 0.299 * r + 0.587 * g + 0.114 * b;
            return luminance < 128;
          }
        }
        current = current.parentElement;
      }
      return false;
    };

    const shouldIgnore = (target) => {
      if (!target || typeof target.closest !== "function") return true;
      return (
        Boolean(
          target.closest(
            "header, nav, button, a, [role='button'], img, picture, video, svg, input, textarea"
          )
        ) || isOverBackgroundImage(target)
      );
    };

    const updatePaletteForTarget = (target) => {
      const nextTheme = isDarkBackground(target) ? "dark" : "light";
      if (nextTheme !== currentTheme) {
        currentTheme = nextTheme;
        simulation.setConfig({
          colorPalette:
            nextTheme === "dark" ? DARK_SECTION_PALETTE : LIGHT_SECTION_PALETTE,
        });
      }
    };

    // Helper to trigger a multi-color fluid splash
    const triggerSplash = (canvas, x, y, offsets) => {
      offsets.forEach(([dx, dy], index) => {
        setTimeout(() => {
          canvas.dispatchEvent(
            new MouseEvent("mousedown", {
              clientX: x,
              clientY: y,
              bubbles: false,
            })
          );
          canvas.dispatchEvent(
            new MouseEvent("mousemove", {
              clientX: x + dx,
              clientY: y + dy,
              bubbles: false,
            })
          );
          canvas.dispatchEvent(
            new MouseEvent("mouseup", {
              clientX: x + dx,
              clientY: y + dy,
              bubbles: false,
            })
          );
        }, index * 35);
      });
    };

    try {
      simulation = new WebGLFluidEnhanced(container);

      simulation.setConfig({
        transparent: true,
        simResolution: 128,
        dyeResolution: 1024,
        densityDissipation: 6.5,  // Fast fade when stopped
        velocityDissipation: 3.0,
        pressure: 0.1,
        curl: 25,
        splatRadius: 0.2,
        splatForce: 4500,
        shading: false,
        colorUpdateSpeed: 12,     // Cycles cleanly so clicks produce dual colors
        bloom: false,
        colorPalette: LIGHT_SECTION_PALETTE,
      });

      simulation.start();

      const canvas = container.querySelector("canvas");
      if (canvas) {
        canvas.style.background = "transparent";
        canvas.style.pointerEvents = "none";
      }

      handleMouseMove = (e) => {
        if (!canvas || shouldIgnore(e.target)) return;
        updatePaletteForTarget(e.target);

        canvas.dispatchEvent(
          new MouseEvent("mousemove", {
            clientX: e.clientX,
            clientY: e.clientY,
            bubbles: false,
          })
        );
      };

      // Single click: twin-color splash in two directions
      handleClick = (e) => {
        if (!canvas || shouldIgnore(e.target)) return;
        updatePaletteForTarget(e.target);

        triggerSplash(canvas, e.clientX, e.clientY, [
          [28, -22],
          [-28, 22],
        ]);
      };

      // Double click: wider multi-color burst
      handleDoubleClick = (e) => {
        if (!canvas || shouldIgnore(e.target)) return;
        updatePaletteForTarget(e.target);

        triggerSplash(canvas, e.clientX, e.clientY, [
          [42, -30],
          [-42, -30],
          [42, 30],
          [-42, 30],
          [0, -45],
        ]);
      };

      window.addEventListener("mousemove", handleMouseMove);
      window.addEventListener("click", handleClick);
      window.addEventListener("dblclick", handleDoubleClick);
    } catch (err) {
      console.warn("WebGL Fluid Cursor disabled:", err);
    }

    return () => {
      if (handleMouseMove) window.removeEventListener("mousemove", handleMouseMove);
      if (handleClick) window.removeEventListener("click", handleClick);
      if (handleDoubleClick) window.removeEventListener("dblclick", handleDoubleClick);
      if (simulation) simulation.stop();
    };
  }, []);

  return (
    <div
      className="pointer-events-none fixed inset-0 z-[9999] hidden h-screen w-screen overflow-hidden md:block"
      style={{ opacity: 0.75 }}
    >
      <div ref={containerRef} className="h-full w-full" />
    </div>
  );
}