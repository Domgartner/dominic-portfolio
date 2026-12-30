import type { Description } from "./types";

const description: Description = {
  intro: (
    <>
      <p>
        For the final project in <strong>ENSF 381</strong> at the{" "}
        <strong>University of Calgary</strong>, we developed an obituary
        application that allows users to create, store, and listen to obituaries
        for the deceased. This web application leverages{" "}
        <strong>AWS cloud infrastructure</strong> and the{" "}
        <strong>ChatGPT API</strong> to generate personalized obituaries based
        on user inputs.
      </p>
    </>
  ),
  sections: [
    {
      title: "Frontend: React",
      body: (
        <>
          <p>
            The frontend of the application was built using{" "}
            <strong>React</strong>, providing a user-friendly interface where
            users can input details about the deceased, manage obituary entries,
            and interact with other functionalities like text-to-speech
            playback.
          </p>
        </>
      ),
    },
    {
      title: "Backend: Python and AWS Infrastructure Managed with Terraform",
      body: (
        <>
          <p>
            The backend was implemented using <strong>Python</strong> to
            interact with <strong>AWS services</strong>, handling user data and
            requests. The infrastructure was configured via{" "}
            <strong>Terraform</strong> for infrastructure-as-code automation,
            ensuring scalable, secure, and maintainable cloud operations.
          </p>
        </>
      ),
    },
    {
      title: "AWS Services Used:",
      body: (
        <>
          <ul>
            <li>
              <strong>AWS Lambda:</strong> For serverless execution of backend
              logic, including data processing and interaction with external
              APIs (like ChatGPT).
            </li>
            <li>
              <strong>Cloudinary:</strong> For handling media assets, such as
              images uploaded for each obituary.
            </li>
            <li>
              <strong>AWS Systems Manager Parameter Store:</strong> Ensures
              secure storage of sensitive information, including API keys for
              ChatGPT and other AWS functions.
            </li>
            <li>
              <strong>Amazon Polly:</strong> Converts obituary text into speech,
              allowing users to listen to the obituary being read aloud.
            </li>
            <li>
              <strong>DynamoDB:</strong> Serves as the primary database, storing
              obituary data such as user inputs, generated text, and metadata.
            </li>
          </ul>
        </>
      ),
    },
    {
      title: "Core Functionality:",
      body: (
        <>
          <ul>
            <li>
              <strong>Obituary Creation:</strong> Users are prompted to enter
              personal information about the deceased (e.g., name, date of
              birth, life details). This information is sent to the{" "}
              <strong>ChatGPT API</strong>, which generates a unique obituary
              narrative based on the provided inputs.
            </li>
            <li>
              <strong>Audio Playback:</strong> Using{" "}
              <strong>Amazon Polly</strong>, users can listen to the obituary
              text, which is synthesized into lifelike speech.
            </li>
            <li>
              <strong>Obituary Management:</strong> Users can store, access, and
              manage their obituaries, all securely handled via the AWS backend.
            </li>
          </ul>
        </>
      ),
    },
  ],
};

export default description;
