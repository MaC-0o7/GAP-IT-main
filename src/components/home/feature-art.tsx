import type { ReactNode } from "react";

export type FeatureArtKind =
  | "measurements"
  | "spc"
  | "traceability"
  | "instruments"
  | "events"
  | "roles";

function Artwork({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={`feature-art ${className}`.trim()}
      height="100%"
      preserveAspectRatio="xMidYMid meet"
      viewBox="0 0 360 180"
      width="100%"
    >
      {children}
    </svg>
  );
}

export function FeatureArt({ kind }: { kind: FeatureArtKind }) {
  switch (kind) {
    case "measurements":
      return (
        <Artwork className="feature-art--measurements">
          <path className="feature-art__line feature-art__line--quiet" d="M22 142H338" />
          <path
            className="feature-art__line feature-art__line--draw"
            d="M24 112C48 112 48 76 76 76S105 125 133 125 164 50 193 50s34 64 62 64 42-31 81-31"
            strokeDasharray="400"
            strokeDashoffset="0"
          />
          <circle className="feature-art__node feature-art__node--pulse" cx="76" cy="76" r="5" />
          <circle className="feature-art__node" cx="193" cy="50" r="5" />
          <circle className="feature-art__node" cx="276" cy="114" r="5" />
        </Artwork>
      );
    case "spc":
      return (
        <Artwork className="feature-art--spc">
          <path className="feature-art__line feature-art__line--quiet" d="M24 90H336" strokeDasharray="6 7" />
          <path
            className="feature-art__line feature-art__line--draw"
            d="M28 104L73 83 112 98 153 63 196 88 237 71 281 96 332 58"
            strokeDasharray="400"
            strokeDashoffset="0"
          />
          <circle className="feature-art__node feature-art__node--pulse" cx="153" cy="63" r="4.5" />
        </Artwork>
      );
    case "traceability":
      return (
        <Artwork className="feature-art--traceability">
          <path className="feature-art__line feature-art__line--quiet" d="M52 90H308" />
          <path
            className="feature-art__line feature-art__line--draw"
            d="M52 90H308"
            strokeDasharray="400"
            strokeDashoffset="0"
          />
          {[52, 137, 223, 308].map((x, index) => (
            <circle
              className={`feature-art__node${index === 2 ? " feature-art__node--pulse" : ""}`}
              cx={x}
              cy="90"
              key={x}
              r="13"
            />
          ))}
        </Artwork>
      );
    case "instruments":
      return (
        <Artwork className="feature-art--instruments">
          <path className="feature-art__line feature-art__line--quiet" d="M180 91L75 39M180 91L285 39M180 91L75 143M180 91L285 143" />
          <path className="feature-art__line feature-art__line--draw" d="M180 91L75 39M180 91L285 39M180 91L75 143M180 91L285 143" strokeDasharray="400" strokeDashoffset="0" />
          <rect className="feature-art__row" height="42" rx="12" width="74" x="143" y="70" />
          <circle className="feature-art__node feature-art__node--pulse" cx="75" cy="39" r="10" />
          <circle className="feature-art__node" cx="285" cy="39" r="10" />
          <circle className="feature-art__node" cx="75" cy="143" r="10" />
          <circle className="feature-art__node" cx="285" cy="143" r="10" />
        </Artwork>
      );
    case "events":
      return (
        <Artwork className="feature-art--events">
          <rect className="feature-art__row" height="28" rx="8" width="264" x="48" y="28" />
          <rect className="feature-art__row" height="28" rx="8" width="264" x="48" y="76" />
          <rect className="feature-art__row" height="28" rx="8" width="264" x="48" y="124" />
          <path className="feature-art__line" d="M61 42l5 5 9-11M61 90l5 5 9-11" />
          <path className="feature-art__line feature-art__line--draw" d="M61 138l5 5 9-11" strokeDasharray="400" strokeDashoffset="0" />
          <path className="feature-art__line" d="M91 42h166M91 90h134M91 138h150" />
          <circle className="feature-art__node feature-art__node--pulse" cx="284" cy="90" r="5" />
        </Artwork>
      );
    case "roles":
      return (
        <Artwork className="feature-art--roles">
          <rect className="feature-art__row" height="32" rx="16" width="74" x="30" y="24" />
          <rect className="feature-art__row" height="32" rx="16" width="74" x="143" y="24" />
          <rect className="feature-art__row" height="32" rx="16" width="74" x="256" y="24" />
          <path className="feature-art__line feature-art__line--quiet" d="M40 82h280M40 112h280M40 142h280" />
          <path className="feature-art__line feature-art__line--draw" d="M40 82h220M40 112h172M40 142h112" strokeDasharray="400" strokeDashoffset="0" />
          <circle className="feature-art__node feature-art__node--pulse" cx="260" cy="82" r="4" />
        </Artwork>
      );
  }
}
