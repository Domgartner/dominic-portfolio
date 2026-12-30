import type { Description } from "./types";

const description: Description = {
  intro: (
    <>
      <p>
        <strong>Rolling Stones</strong> is an educational game developed to
        train and test geotechnical engineering concepts, specifically the use
        of reinforcements to stabilize slopes. Built with Next.js and Three.js,
        the game combines interactive 3D environments with custom animations,
        music, and structured levels that challenge players to apply technical
        knowledge in a dynamic and engaging way.
      </p>
    </>
  ),
  sections: [
    {
      title: "Key Features and Functionalities",
      parts: [
        {
          title: "Framework and Libraries:",
          body: (
            <>
              <p>
                The game is developed using <strong>Next.js</strong> for its
                frontend architecture and
                <strong> Three.js</strong> for rendering 3D graphics. This
                combination allows for responsive user interfaces alongside
                immersive 3D simulations.
              </p>
            </>
          ),
        },
        {
          title: "Core Features:",
          body: (
            <>
              <ul>
                <li>
                  <strong>Geotechnical Simulation:</strong> Players test slope
                  stability by applying reinforcements, directly engaging with
                  engineering principles.
                </li>
                <li>
                  <strong>Python Integration:</strong> A{" "}
                  <strong>Python backend</strong> interfaces with the GeoStudio
                  solve kernel through a <strong>gRPC API</strong>, enabling
                  real-time slope stability calculations that power the game’s
                  mechanics.
                </li>
                <li>
                  <strong>Custom Animations:</strong> Smooth and purposeful
                  animations enhance both gameplay and visualization of
                  engineering effects.
                </li>
                <li>
                  <strong>Level-Based Design:</strong> A series of progressively
                  difficult levels challenges players to apply increasingly
                  complex technical concepts.
                </li>
                <li>
                  <strong>Interactive Learning:</strong> The game bridges theory
                  and practice by offering scenarios that simulate real-world
                  geotechnical challenges.
                </li>
                <li>
                  <strong>Audio Integration:</strong> Background music and sound
                  effects create a more engaging and interactive player
                  experience.
                </li>
              </ul>
            </>
          ),
        },
      ],
    },
    {
      title: "Functionality",
      body: (
        <>
          <p>
            Rolling Stones provides an interactive environment where engineering
            knowledge is tested through decision-making and problem-solving.
            When a player applies reinforcements, the Python backend
            communicates with the GeoStudio solve kernel via gRPC to compute
            slope stability outcomes in real time. These results are seamlessly
            visualized through the Next.js and Three.js frontend, allowing
            players to immediately observe and adapt their strategies. The
            integration of physics-based mechanics with validated geotechnical
            computations ensures that the gameplay is both engaging and
            technically accurate.
          </p>
        </>
      ),
    },
    {
      title: "Usage",
      body: (
        <>
          <p>
            The game is designed as both a training and testing tool for
            geotechnical engineers and students. It can be used in academic or
            professional settings to reinforce learning, provide hands-on
            practice with slope stability concepts, or as a fun way to assess
            engineering problem-solving skills in a gamified context.
          </p>
        </>
      ),
    },
  ],
};

export default description;
