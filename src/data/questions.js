export const questions = [
  {
    id: 1,
    question: "What is React?",
    options: [
      "A server-side programming language",
      "A user interface library built in JavaScript",
      "A database management system",
      "A styling design framework like Bootstrap"
    ],
    correctAnswerIndex: 1,
    explanation: "React is a popular free and open-source front-end JavaScript library for building highly interactive user interfaces based on components."
  },
  {
    id: 2,
    question: "Which hook is used for state management?",
    options: [
      "useEffect",
      "useContext",
      "useState",
      "useReducer"
    ],
    correctAnswerIndex: 2,
    explanation: "useState is the fundamental hook in React that allows you to add and manage local component state in functional components."
  },
  {
    id: 3,
    question: "React is developed by which company?",
    options: [
      "Google",
      "Microsoft",
      "Meta (formerly Facebook)",
      "Twitter"
    ],
    correctAnswerIndex: 2,
    explanation: "React was created by Jordan Walke, a software engineer at Facebook (now Meta), and was first deployed on Facebook's News Feed in 2011."
  },
  {
    id: 4,
    question: "What is the virtual DOM in React?",
    options: [
      "A physical copy of the HTML document stored in database",
      "A direct link to browser's developer console tools",
      "A lightweight virtual representation of the real DOM synced via reconciliation",
      "A styling rendering engine built specifically for CSS animations"
    ],
    correctAnswerIndex: 2,
    explanation: "The virtual DOM is a programming concept where a virtual representation of a UI is kept in memory and synced with the 'real' DOM by a library such as ReactDOM (a process called reconciliation)."
  },
  {
    id: 5,
    question: "What is the purpose of 'key' prop in React lists?",
    options: [
      "To apply CSS classes to specific elements dynamically",
      "To identify which items have changed, are added, or are removed for efficient rendering",
      "To encrypt data stored in individual list elements",
      "To register DOM events like onClick on listing elements"
    ],
    correctAnswerIndex: 1,
    explanation: "Keys help React identify which items have changed, been added, or been removed. They should be given to elements inside an array to give them a stable identity."
  }
];
