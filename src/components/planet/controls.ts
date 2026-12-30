export type Controls = {
  yaw: number;
  pitch: number;
  yawSpeed: number;
  pitchSpeed: number;
  zoom: number;
  zoomTarget: number;
  dragging: boolean;
  /** Set once the visitor takes over, which stops the slow idle spin for a while. */
  restUntil: number;
  /** Landmark to turn towards, for keyboard users. */
  turnTo: string | null;
  hovered: string | null;
  /** Whether a point on the canvas, from -1 to 1 each way, is on the planet. */
  isOnPlanet: (x: number, y: number) => boolean;
};

export const newControls = (): Controls => ({
  yaw: 0,
  pitch: 0,
  yawSpeed: 0,
  pitchSpeed: 0,
  zoom: 1,
  zoomTarget: 1,
  dragging: false,
  restUntil: 0,
  turnTo: null,
  hovered: null,
  isOnPlanet: () => false,
});

export const MAX_PITCH = 0.9;
export const clamp = (value: number, low: number, high: number) =>
  Math.min(high, Math.max(low, value));
export const clampZoom = (value: number) => clamp(value, 0.75, 1.9);
