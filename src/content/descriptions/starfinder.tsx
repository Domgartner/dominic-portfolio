import type { Description } from "./types";

const description: Description = {
  intro: (
    <>
      <p>
        An iPhone app that <strong>names the stars you point it at</strong>.
        Take a picture and the labels stay on it, then collect the
        constellations you have seen. It works with no signal.
      </p>
    </>
  ),
  sections: [
    {
      title: "Which Star Is That?",
      body: (
        <>
          <ul>
            <li>
              <strong>Point:</strong> Names and constellation lines appear over
              the live camera.
            </li>
            <li>
              <strong>Tap:</strong> Each star opens a short page with its story,
              brightness, color and place in the sky.
            </li>
            <li>
              <strong>Take a Picture:</strong> The app keeps it with its labels,
              and lists what is in it.
            </li>
          </ul>
        </>
      ),
    },
    {
      title: "Reading Your Own Photos",
      body: (
        <>
          <p>
            It can also name the stars in a{" "}
            <strong>photo you already have</strong>. The app matches the pattern
            of stars against its own catalog. A star counts only if it stands
            out in the photo where the match says it should be, and a photo that
            cannot be matched adds nothing.
          </p>
        </>
      ),
    },
    {
      title: "Collecting All 88 Constellations",
      body: (
        <>
          <ul>
            <li>
              <strong>Collect:</strong> A picture of the real sky adds the stars
              and constellations found in it to your collection.
            </li>
            <li>
              <strong>Find:</strong> Pick one you are missing and follow the
              arrow to it.
            </li>
            <li>
              <strong>Compare:</strong> Swap codes with friends to see what you
              have both seen, and what is new for both of you tonight.
            </li>
          </ul>
        </>
      ),
    },
    {
      title: "Planning the Night",
      body: (
        <>
          <ul>
            <li>
              <strong>Tonight:</strong> Slide through the hours to see the sky
              at any time, and when it is best to go out.
            </li>
            <li>
              <strong>Sky Quality:</strong> A score from 0 to 10 for your sky,
              with darker places nearby.
            </li>
            <li>
              <strong>Coming Up:</strong> Eclipses, full moons, planets and
              space station passes.
            </li>
          </ul>
        </>
      ),
    },
    {
      title: "Made for the Dark",
      body: (
        <>
          <p>
            A <strong>red mode</strong> protects your night vision. Under city
            glow, the camera lowers its gain and stacks more frames. The star
            catalog is stored on the phone, so only extras such as clouds,
            aurora and space station passes need a connection.
          </p>
        </>
      ),
    },
    {
      title: "How It Works",
      body: (
        <>
          <p>
            The app is built with <strong>React Native</strong> and{" "}
            <strong>Expo</strong>. A star matcher in <strong>Rust</strong> works
            out where a picture points, and a camera module in{" "}
            <strong>Swift</strong> sets the exposure and stacks the frames.
            Between matches, the motion sensors hold the names in place.
          </p>
        </>
      ),
    },
  ],
};

export default description;
