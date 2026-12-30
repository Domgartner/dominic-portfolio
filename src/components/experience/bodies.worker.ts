import { makeBodies } from "./bodies";

const bodies = makeBodies();
const { cut, ...grounds } = bodies;
const buffers = [...Object.values(grounds), ...cut].flatMap((part) =>
  Object.values(part).map((array) => array.buffer as ArrayBuffer),
);
self.postMessage(bodies, { transfer: buffers });
