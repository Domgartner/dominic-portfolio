import type { Bodies } from "./bodies";

const makeInWorker = () =>
  new Promise<Bodies>((resolve, reject) => {
    const worker = new Worker(new URL("./bodies.worker.ts", import.meta.url), {
      type: "module",
    });
    worker.onmessage = ({ data }: MessageEvent<Bodies>) => {
      resolve(data);
      worker.terminate();
    };
    worker.onerror = () => {
      reject(new Error("The planets could not be made"));
      worker.terminate();
    };
  });

/** Fetches the code of the live planets and works out their shapes, without holding up the page. */
export async function loadPlanets() {
  const [bodies] = await Promise.all([
    makeInWorker(),
    import("./PlanetsScene"),
  ]);
  return bodies;
}

/** Calls back once the page has loaded and has a moment to spare. Returns a way to cancel. */
export function whenQuiet(callback: () => void) {
  let timer = 0;
  let idle = 0;
  const wait = () => {
    timer = window.setTimeout(() => {
      if ("requestIdleCallback" in window)
        idle = window.requestIdleCallback(callback, { timeout: 1500 });
      else callback();
    }, 600);
  };
  if (document.readyState === "complete") wait();
  else window.addEventListener("load", wait, { once: true });
  return () => {
    window.removeEventListener("load", wait);
    window.clearTimeout(timer);
    if (idle) window.cancelIdleCallback(idle);
  };
}
