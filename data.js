export const data = [
  {
    id: 1,
    message: "How do you know that this works?",
    author: "dev_a",
    added: new Date(2024, 11, 20),
  },
  {
    id: 2,
    message: "Well, I tested it out yesterday on my machine...",
    author: "dev_b",
    added: new Date(2024, 11, 20),
  },
  {
    id: 3,
    message: "And?",
    author: "dev_c",
    added: new Date(2024, 11, 21),
  },
  {
    id: 4,
    message: "It worked on my machine!",
    author: "dev_b",
    added: new Date(2024, 11, 21),
  },
  {
    id: 4,
    message: "Oh not this again",
    author: "dev_a",
    added: new Date(2024, 11, 21),
  },
  {
    id: 5,
    message:
      "Did you only test on your machine? Or did you create a container to test it?",
    author: "dev_c",
    added: new Date(2024, 11, 22),
  },
  {
    id: 6,
    message: "What is a container?",
    author: "dev_b",
    added: new Date(2024, 11, 23),
  },
];

/**
 * @param {number} id
 */
export async function getMessageById(id) {
  return data.find((message) => message.id === id);
}
