import type { Description } from "./types";

const description: Description = {
  intro: (
    <>
      <p>
        A drone that locks onto a person or object and{" "}
        <strong>follows it on its own</strong>. This was my engineering capstone
        project, built with a team and sponsored by{" "}
        <strong>Lockheed Martin</strong>.
      </p>
    </>
  ),
  sections: [
    {
      title: "The Problem",
      body: (
        <>
          <p>
            Many drones can keep a camera pointed at a target, but the drone
            itself doesn&rsquo;t move to keep up. Once the target leaves the
            camera&rsquo;s reach, it is lost. Our goal was a drone that{" "}
            <strong>adjusts its own flight path</strong> to keep the target in
            view, without a pilot stepping in. That could help with search and
            rescue, or with tracking animal migration.
          </p>
        </>
      ),
    },
    {
      title: "Locking Onto a Target",
      body: (
        <>
          <ul>
            <li>
              <strong>Detect:</strong> A YOLO model finds people, cars and other
              objects in the live video. Pointing at one highlights it.
            </li>
            <li>
              <strong>Lock:</strong> One click starts the lock, and an OpenCV
              tracker keeps hold of that target from frame to frame. If the
              tracker becomes unsure, the detector corrects it.
            </li>
            <li>
              <strong>Locate:</strong> The target&rsquo;s place in the picture,
              with the drone&rsquo;s position, height and heading, gives its
              latitude and longitude.
            </li>
            <li>
              <strong>Follow:</strong> Those coordinates go back to the drone as
              its next destination, and are updated as the target moves.
            </li>
          </ul>
        </>
      ),
    },
    {
      title: "The Ground Control Station",
      body: (
        <>
          <p>
            The operator works from a <strong>Next.js</strong> interface, with
            the drone&rsquo;s live video behind a heads-up display. It shows the
            battery, flight mode, telemetry and current target. The operator can
            change the flight mode, record a target, switch units and pin the
            readings that matter most. Video arrives over{" "}
            <strong>WebRTC</strong> and telemetry over{" "}
            <strong>WebSockets</strong>.
          </p>
        </>
      ),
    },
    {
      title: "The Drone",
      body: (
        <>
          <p>
            We built it on an ARRIS M900 quadcopter frame, with a{" "}
            <strong>Pixhawk</strong> flight controller running{" "}
            <strong>ArduPilot</strong> and a downward-facing 4K camera. A{" "}
            <strong>Raspberry Pi 5</strong> on board streams video and telemetry
            to the ground over a long-range radio link, and passes commands to
            the flight controller over MAVLink.
          </p>
        </>
      ),
    },
    {
      title: "Replaying a Mission",
      body: (
        <>
          <p>
            Each recorded target is saved to <strong>DynamoDB</strong>. A
            separate web app then replays its path on a 3D{" "}
            <strong>MapboxGL</strong> map, with its speed, heading and mission
            statistics. The replay can be paused, skipped or restarted.
          </p>
        </>
      ),
    },
    {
      title: "Results",
      body: (
        <>
          <p>
            We tested in the <strong>SITL</strong> and <strong>Gazebo</strong>{" "}
            simulators first, then in real flights.
          </p>
          <ul>
            <li>
              <strong>Flight:</strong> Stable for more than 5 minutes, at over
              100 ft above the ground.
            </li>
            <li>
              <strong>Range:</strong> A reliable link at over 1,000 ft.
            </li>
            <li>
              <strong>Video:</strong> Real-time detection and tracking at 720p
              and 60 frames per second.
            </li>
            <li>
              <strong>Accuracy:</strong> An average tracking error of about 4 to
              6 m, and about 10 m at worst when the target was briefly lost.
            </li>
          </ul>
        </>
      ),
    },
    {
      title: "My Part",
      body: (
        <>
          <ul>
            <li>
              <strong>Control Station:</strong> Built much of the interface,
              including the display, controls and telemetry.
            </li>
            <li>
              <strong>Servers:</strong> Wrote the first WebSocket servers for
              the ground station and the drone.
            </li>
            <li>
              <strong>Tracking:</strong> Added click-to-lock tracking and made
              the video processing faster.
            </li>
            <li>
              <strong>Replay:</strong> Built the map replay and the app around
              it.
            </li>
            <li>
              <strong>Testing:</strong> Set up automated tests that run on every
              change with GitHub Actions.
            </li>
          </ul>
        </>
      ),
    },
  ],
};

export default description;
