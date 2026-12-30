import type { Description } from "./types";

const description: Description = {
  intro: (
    <>
      <p>
        A drone competition in two rounds. In Calgary, our team won{" "}
        <strong>first place</strong> with a ground control station that flies a
        small drone swarm by voice. That took us to the finals, where the
        challenge was to make a drone <strong>hover without GPS</strong>.
      </p>
    </>
  ),
  sections: [
    {
      title: "Round One: Calgary, First Place",
      body: (
        <>
          <p>
            The challenge was to control drones around a simulated walled
            compound using <strong>spoken commands</strong>. The system had to
            carry out valid commands, refuse unsafe or impossible ones, and tell
            the operator why. We built <strong>Pluto</strong>, a ground control
            station for two drones, Alpha and Bravo.
          </p>
        </>
      ),
      parts: [
        {
          title: "Talking to the Drones",
          body: (
            <>
              <ul>
                <li>
                  <strong>Wake Word:</strong> The operator says
                  &ldquo;Pluto&rdquo; or presses a button, and the station
                  answers out loud.
                </li>
                <li>
                  <strong>Speech to Text:</strong> OpenAI&rsquo;s Whisper model
                  turns the command into text.
                </li>
                <li>
                  <strong>Understanding:</strong> A Rasa language model that we
                  trained on our own drone phrases picks out the action, the
                  drone, the height and the place.
                </li>
                <li>
                  <strong>Several at Once:</strong> One sentence can hold more
                  than one command, or address both drones.
                </li>
              </ul>
            </>
          ),
        },
        {
          title: "Keeping It Safe",
          body: (
            <>
              <ul>
                <li>
                  <strong>State Checks:</strong> Commands that make no sense are
                  blocked with a reason, such as disarming in mid-air.
                </li>
                <li>
                  <strong>Confirmation:</strong> The operator accepts or rejects
                  each key action, such as arming, takeoff or landing, before it
                  is sent.
                </li>
                <li>
                  <strong>No-Go Zones:</strong> Flights to the fuel depot or the
                  communications tower are refused.
                </li>
                <li>
                  <strong>Route Planning:</strong> The planner checks the
                  straight path for obstacles and looks for a detour if it is
                  blocked.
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
                A <strong>Next.js</strong> interface shows both drones and the
                compound on a live Mapbox map, next to their telemetry,
                warnings, confirmations and a command log. Everything updates
                live over <strong>WebSockets</strong>.
              </p>
            </>
          ),
        },
        {
          title: "Flying and Testing",
          body: (
            <>
              <p>
                A <strong>FastAPI</strong> server connects the voice system, the
                interface and the drones, and sends flight commands over MAVLink
                with <strong>pymavlink</strong>. We tested with{" "}
                <strong>ArduPilot SITL</strong>, which runs the real autopilot
                software on simulated drones.
              </p>
            </>
          ),
        },
      ],
    },
    {
      title: "The Finals: Hovering Without GPS",
      body: (
        <>
          <p>
            In the finals, a real drone had to hold its position with{" "}
            <strong>no GPS</strong>, using a camera that points straight down.
            The goal was to stay over one spot from as high as possible, with
            all the computing done on board.
          </p>
        </>
      ),
      parts: [
        {
          title: "Holding Position by Sight",
          body: (
            <>
              <p>
                The software uses <strong>optical flow</strong>: it tracks
                points on the ground to measure how the drone moves. Comparing
                each frame only with the one before lets small errors add up
                into drift. Ours compares each frame with a{" "}
                <strong>saved reference image</strong> instead, which cut the
                drift sharply in our tests. ArduPilot combines this with the
                motion sensors, and with height from the barometer, to hold the
                drone in place.
              </p>
            </>
          ),
        },
        {
          title: "Dealing With a Wobbly Camera",
          body: (
            <>
              <p>
                The camera has a <strong>rolling shutter</strong>, so it reads
                each picture row by row. Vibration bends the image, an effect
                called jello, and that can look like movement. We built tools to
                measure it, along with camera calibration and a warning for when
                the hold becomes unreliable.
              </p>
            </>
          ),
        },
        {
          title: "Testing Before Flying",
          body: (
            <>
              <p>
                We built a simulator with <strong>Gazebo</strong> and ArduPilot
                SITL that runs the same vision code as the drone. It adds wind,
                vibration, lens distortion, rolling shutter and a slower
                computer, so we could compare methods and see what fails before
                a real flight.
              </p>
            </>
          ),
        },
      ],
    },
    {
      title: "My Part",
      body: (
        <>
          <ul>
            <li>
              <strong>Calgary, Interface:</strong> Set up the web app and built
              its layout, map, telemetry, warnings and voice display.
            </li>
            <li>
              <strong>Calgary, Server:</strong> Wrote the first version of the
              backend and the live WebSocket connection, and added the command
              checks and confirmations.
            </li>
            <li>
              <strong>Finals, Jello:</strong> Researched and prototyped ways to
              detect jello from the image alone, and tested blurring to reduce
              it.
            </li>
            <li>
              <strong>Finals, Tracking:</strong> Built and compared ground
              trackers, including one that lines up each whole frame with a
              reference image.
            </li>
          </ul>
        </>
      ),
    },
  ],
};

export default description;
