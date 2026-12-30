import type { Description } from "./types";

// Wording from the project's README.
const description: Description = {
  intro: (
    <>
      <p>
        The 3D Model Viewer is a lightweight application designed to load,
        display, and interact with 3D models. It provides an intuitive interface
        for users to explore 3D assets with ease. The application leverages{" "}
        <strong>imGUI</strong> for user interface controls and supports various
        3D model formats.
      </p>
    </>
  ),
  sections: [
    {
      title: "Features",
      body: (
        <>
          <ul>
            <li>Load and render 3D models.</li>
            <li>Rotate, zoom, and pan the camera.</li>
            <li>Adjust lighting and shading settings.</li>
            <li>
              User-friendly controls via <strong>imGUI</strong>.
            </li>
            <li>Easily extendable</li>
          </ul>
        </>
      ),
    },
    {
      title: "Camera Controls",
      body: (
        <>
          <ul>
            <li>
              <strong>Rotate Camera:</strong> Use mouse to move camera.
            </li>
            <li>
              <strong>Movement:</strong> WASD keys
            </li>
            <li>
              <strong>Zoom In/Out:</strong> Use the scroll wheel.
            </li>
          </ul>
        </>
      ),
    },
  ],
};

export default description;
