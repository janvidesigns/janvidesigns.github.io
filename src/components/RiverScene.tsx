"use client";

import { useId } from "react";

type RiverSceneProps = {
  className?: string;
};

/** One tile width of the gentle-wave path (matches path d="… v44h-352z") */
const WAVE_PERIOD = 352;

const WAVE_LAYERS = [
  { y: 0, fill: "rgba(250, 247, 240, 0.22)", dur: "14s" },
  { y: 5, fill: "rgba(207, 90, 63, 0.12)", dur: "18s" },
  { y: 3, fill: "rgba(207, 90, 63, 0.2)", dur: "22s" },
  { y: 7, fill: "rgba(250, 247, 240, 0.32)", dur: "28s" },
] as const;

function WaveLayer({
  waveId,
  layer,
}: {
  waveId: string;
  layer: (typeof WAVE_LAYERS)[number];
}) {
  return (
    <g>
      <use href={`#${waveId}`} x="48" y={layer.y} fill={layer.fill} />
      <use href={`#${waveId}`} x={48 + WAVE_PERIOD} y={layer.y} fill={layer.fill} />
      <animateTransform
        attributeName="transform"
        type="translate"
        from="0 0"
        to={`${-WAVE_PERIOD} 0`}
        dur={layer.dur}
        repeatCount="indefinite"
        calcMode="linear"
      />
    </g>
  );
}

/**
 * Animated wave river — seamless horizontal flow.
 */
export function RiverScene({ className = "" }: RiverSceneProps) {
  const waveId = `gentle-wave-${useId().replace(/:/g, "")}`;

  return (
    <div
      className={`pointer-events-none w-full overflow-hidden select-none ${className}`}
      aria-hidden
    >
      <svg
        className="waves block h-full w-full"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 24 150 28"
        preserveAspectRatio="none"
        shapeRendering="auto"
      >
        <defs>
          <path
            id={waveId}
            d="M-160 44c30 0 58-18 88-18s 58 18 88 18 58-18 88-18 58 18 88 18 v44h-352z"
          />
        </defs>
        <g className="parallax">
          {WAVE_LAYERS.map((layer, i) => (
            <WaveLayer key={i} waveId={waveId} layer={layer} />
          ))}
        </g>
      </svg>
    </div>
  );
}
