import type { Description } from "./types";

const description: Description = {
  intro: (
    <>
      <p>
        This project involves the development of a fully importable and usable
        data structures module in Java, designed to serve as an alternative to
        built-in data structure libraries. The module, created as the final
        assignment for <strong>ENSF 338</strong> at the University of Calgary,
        showcases various data structures, each with complete functionality and
        extensive user-facing methods.
      </p>
    </>
  ),
  sections: [
    {
      title: "Key Features and Functionalities",
      parts: [
        {
          title: "Language and Build Tool:",
          body: (
            <>
              <p>
                The module is written in Java and utilizes{" "}
                <strong>Apache Maven</strong> for project management and build
                automation. This allows for easy integration and packaging of
                the data structures for use in other Java applications.
              </p>
            </>
          ),
        },
        {
          title: "Implemented Data Structures:",
          body: (
            <>
              <ul>
                <li>
                  <strong>Singly Linked List:</strong> A linear collection of
                  elements where each element points to the next.
                </li>
                <li>
                  <strong>Circular Singly Linked List:</strong> A variation of
                  the singly linked list where the last element points back to
                  the first.
                </li>
                <li>
                  <strong>Doubly Linked List:</strong> A linked list where each
                  node contains references to both the next and previous nodes.
                </li>
                <li>
                  <strong>Circular Doubly Linked List:</strong> A doubly linked
                  list in which the last node points to the first node, and the
                  first node points to the last node.
                </li>
                <li>
                  <strong>Stack:</strong> A collection following the Last In
                  First Out (LIFO) principle, supporting push and pop
                  operations.
                </li>
                <li>
                  <strong>Queue:</strong> A collection adhering to the First In
                  First Out (FIFO) principle, supporting enqueue and dequeue
                  operations.
                </li>
                <li>
                  <strong>AVL Tree:</strong> A self-balancing binary search tree
                  that maintains its balance through rotations during insertions
                  and deletions.
                </li>
                <li>
                  <strong>Binary Search Tree:</strong> A tree data structure
                  where each node has at most two children, and the left
                  child&apos;s value is less than the parent&apos;s while the
                  right child&apos;s value is greater.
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
            Each data structure is equipped with a set of public functions that
            allow users to perform various operations, such as adding, removing,
            and traversing elements. Each data structure class includes a main
            function that contains comprehensive test cases to validate
            functionality across a range of boundary conditions.
          </p>
        </>
      ),
    },
    {
      title: "Usage",
      body: (
        <>
          <p>
            The data structures module can be easily integrated into Java
            projects by importing the package created with Apache Maven. This
            module serves as a practical alternative to Java&apos;s built-in
            data structures, providing developers with flexible and customizable
            options for managing data.
          </p>
        </>
      ),
    },
  ],
};

export default description;
