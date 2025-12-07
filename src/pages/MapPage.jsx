import React, { useState, useEffect, useRef } from "react";
import { useBotStore } from "../store/botStore";
import { getMockBots, moveBotsSmoothly } from "../utils/mockBotApi";

export default function MapPage() {
  const [svgContent, setSvgContent] = useState(null);
  const [svgSize, setSvgSize] = useState({ width: 800, height: 600 });

  const svgContainerRef = useRef(null);
  const mapRef = useRef(null);

  const bots = useBotStore((s) => s.bots);
  const setBots = useBotStore((s) => s.setBots);

  /* -------------------------------------------------------------------
      LOAD INITIAL MOCK BOTS
  ------------------------------------------------------------------- */
  useEffect(() => {
    if (bots.length === 0) {
      const initial = getMockBots().map((b) => ({
        ...b,
        x: Math.random() * svgSize.width,
        y: Math.random() * svgSize.height,
      }));
      setBots(initial);
    }
  }, []);

  /* -------------------------------------------------------------------
      BOT MOVEMENT — Constrained INSIDE SVG Bounds
  ------------------------------------------------------------------- */
  useEffect(() => {
    if (!svgContent) return;

    const interval = setInterval(() => {
      setBots((prev) =>
        moveBotsSmoothly(prev, svgSize.width, svgSize.height)
      );
    }, 700);

    return () => clearInterval(interval);
  }, [svgContent, svgSize]);

  /* -------------------------------------------------------------------
      HANDLE SVG UPLOAD + GET REAL SIZE
  ------------------------------------------------------------------- */
  const handleUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const text = await file.text();
    setSvgContent(text);

    /** Extract width/height from SVG markup */
    const parser = new DOMParser();
    const xml = parser.parseFromString(text, "image/svg+xml");
    const svgEl = xml.querySelector("svg");

    const width = parseFloat(svgEl.getAttribute("width")) || 800;
    const height = parseFloat(svgEl.getAttribute("height")) || 600;

    setSvgSize({ width, height });

    /** Re-randomize bot positions within SVG area */
    setBots((prev) =>
      prev.map((b) => ({
        ...b,
        x: Math.random() * width,
        y: Math.random() * height,
      }))
    );
  };

  return (
    <div className="py-6">
      <div className="mb-4">
        <div className="text-xs font-mono text-emerald-400">WAREHOUSE MAP</div>
        <h2 className="text-2xl font-semibold text-slate-100">Spatial Overview</h2>
        <p className="text-xs text-slate-500 mt-1">
          Upload a warehouse SVG layout to visualize robot movement.
        </p>
      </div>

      {/* Upload Box */}
      <label className="flex flex-col gap-2 text-xs font-mono text-slate-400 mb-4">
        <span>UPLOAD SVG LAYOUT</span>
        <input
          type="file"
          accept=".svg"
          onChange={handleUpload}
          className="p-2 rounded-md border border-slate-700 bg-slate-900 text-slate-300"
        />
      </label>

      {!svgContent && (
        <div className="text-slate-500 text-xs font-mono border border-slate-700 bg-slate-900 p-8 rounded-lg">
          Awaiting map file upload...
        </div>
      )}

      {svgContent && (
        <div className="relative border border-slate-700 bg-slate-900 rounded-xl p-2 mt-4">
          <div
            ref={mapRef}
            className="relative mx-auto"
            style={{
              width: "100%",
              maxWidth: svgSize.width,
              height: svgSize.height,
            }}
          >
            {/* Render SVG */}
            <div
              ref={svgContainerRef}
              className="absolute inset-0"
              dangerouslySetInnerHTML={{ __html: svgContent }}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "contain",
              }}
            />

            {/* BOT MARKERS */}
            {bots.map((b) => (
              <div
                key={b.id}
                style={{
                  position: "absolute",
                  left: b.x,
                  top: b.y,
                  transform: "translate(-50%, -50%)",
                  pointerEvents: "none",
                  zIndex: 20,
                  textAlign: "center",
                }}
              >
                {/* Bot circle */}
                <svg width="26" height="26">
                  <circle
                    cx="13"
                    cy="13"
                    r="10"
                    fill={
                      b.status === "error"
                        ? "#ef4444"
                        : b.status === "busy"
                          ? "#f59e0b"
                          : b.status === "charging"
                            ? "#10b981"
                            : "#3b82f6"
                    }
                    stroke="#000"
                    strokeWidth="1.5"
                  />
                </svg>

                {/* Bot ID — readable on ANY background */}
                <div
                  className="text-[11px] font-bold font-mono text-white"
                  style={{
                    textShadow:
                      "0 0 3px #000, 0 0 6px #000, 1px 1px 2px #000",
                  }}
                >
                  {b.name}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
