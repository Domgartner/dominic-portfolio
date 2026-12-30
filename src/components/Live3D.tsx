"use client";

import { Component, useSyncExternalStore, type ReactNode } from "react";

let webgl: boolean | undefined;
const canDraw3D = () => {
  if (webgl === undefined) {
    const canvas = document.createElement("canvas");
    webgl = Boolean(canvas.getContext("webgl2"));
  }
  return webgl;
};
const never = () => () => {};

/** Whether this browser can draw live 3D. False while the page is still loading. */
export const useCanDraw3D = () =>
  useSyncExternalStore(never, canDraw3D, () => false);

/** Keeps the page usable if a 3D scene fails to start. */
export class Safe extends Component<{
  onFail: () => void;
  children: ReactNode;
}> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch() {
    this.props.onFail();
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}
