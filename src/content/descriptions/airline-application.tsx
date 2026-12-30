import type { Description } from "./types";

const description: Description = {
  intro: (
    <>
      <p>
        The <strong>Java Airline Reservation Application</strong> is a desktop
        application that enables flight bookings and management through a
        user-friendly graphical user interface (GUI). It supports four user
        roles: Guest, User, Admin, and Airline Agent, each with distinct
        functionalities. The application employs object-oriented programming
        (OOP) principles and design patterns, specifically Singleton and
        Strategy, to enhance maintainability.
      </p>
    </>
  ),
  sections: [
    {
      title: "Key Features and Functionalities",
      parts: [
        {
          title: "User Roles:",
          body: (
            <>
              <ul>
                <li>
                  <strong>Guest:</strong> Browse flights and purchase tickets
                  without an account but cannot manage bookings until logged in.
                </li>
                <li>
                  <strong>User:</strong> Buy and manage flights, opt in or out
                  of promotional emails, and receive email notifications for
                  bookings.
                </li>
                <li>
                  <strong>Admin:</strong> Full control over operations,
                  including managing flight schedules, aircraft, crew
                  assignments, and overall application oversight.
                </li>
                <li>
                  <strong>Airline Agent:</strong> Browse flights and purchase
                  tickets on behalf of users, providing personalized support.
                </li>
              </ul>
            </>
          ),
        },
        {
          title: "Graphical User Interface (GUI):",
          body: (
            <>
              <p>
                Developed with Java, the GUI provides an intuitive experience
                and adapts based on user roles to ensure easy access to relevant
                features.
              </p>
            </>
          ),
        },
        {
          title: "Design Patterns:",
          body: (
            <>
              <ul>
                <li>
                  <strong>Singleton Pattern:</strong> Manages database
                  connections, ensuring a single instance is used throughout the
                  application to optimize performance.
                </li>
                <li>
                  <strong>Strategy Pattern:</strong> Dynamically creates GUIs
                  based on user roles, encapsulating different configurations
                  and behaviors.
                </li>
              </ul>
            </>
          ),
        },
        {
          title: "OOP Principles:",
          body: (
            <>
              <p>
                Strong encapsulation restricts internal state access, while
                inheritance and polymorphism enhance code reuse and
                maintainability.
              </p>
            </>
          ),
        },
        {
          title: "UML and Design:",
          body: (
            <>
              <p>
                A UML diagram was created of the system’s architecture,
                detailing class structures and interactions, which aided in
                development and clarity of design.
              </p>
            </>
          ),
        },
        {
          title: "Email Notification System:",
          body: (
            <>
              <p>
                Automated email notifications enhance user engagement regarding
                bookings and promotions.
              </p>
            </>
          ),
        },
        {
          title: "Database Management:",
          body: (
            <>
              <p>
                Interacts with a relational database to store user data and
                flight information, ensuring efficient data retrieval and
                management.
              </p>
            </>
          ),
        },
        {
          title: "Security Measures:",
          body: (
            <>
              <p>
                User authentication protects sensitive information, requiring
                valid credentials for access to flight management features.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};

export default description;
