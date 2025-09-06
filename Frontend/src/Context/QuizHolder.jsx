import React, { createContext, use, useState } from 'react'

const QuizContext = createContext();

const quizData = [
  {
    "id": 1,
    "question": "What does HTML stand for?",
    "options": {
      "A": "Hyperlinks and Text Markup Language",
      "B": "Home Tool Markup Language",
      "C": "Hyper Text Markup Language",
      "D": "Hyper Tool Multi Language"
    },
    "answer": "C"
  },
  {
    "id": 2,
    "question": "Which tag is used to create a hyperlink in HTML?",
    "options": {
      "A": "<link>",
      "B": "<a>",
      "C": "<href>",
      "D": "<hyperlink>"
    },
    "answer": "B"
  },
  {
    "id": 3,
    "question": "Which CSS property controls the text size?",
    "options": {
      "A": "font-style",
      "B": "text-size",
      "C": "font-size",
      "D": "text-style"
    },
    "answer": "C"
  },
  {
    "id": 4,
    "question": "Which HTML tag is used to define an internal style sheet?",
    "options": {
      "A": "<script>",
      "B": "<style>",
      "C": "<css>",
      "D": "<head>"
    },
    "answer": "B"
  },
  {
    "id": 5,
    "question": "Inside which HTML element do we put the JavaScript code?",
    "options": {
      "A": "<javascript>",
      "B": "<script>",
      "C": "<js>",
      "D": "<code>"
    },
    "answer": "B"
  },
  {
    "id": 6,
    "question": "Which method is used to output data to the console in JavaScript?",
    "options": {
      "A": "console.log()",
      "B": "print()",
      "C": "log.console()",
      "D": "display()"
    },
    "answer": "A"
  },
  {
    "id": 7,
    "question": "What does CSS stand for?",
    "options": {
      "A": "Colorful Style Sheets",
      "B": "Creative Style Sheets",
      "C": "Cascading Style Sheets",
      "D": "Computer Style Sheets"
    },
    "answer": "C"
  },
  {
    "id": 8,
    "question": "Which HTML element is used for the largest heading?",
    "options": {
      "A": "<heading>",
      "B": "<h6>",
      "C": "<h1>",
      "D": "<head>"
    },
    "answer": "C"
  },
  {
    "id": 9,
    "question": "Which of the following is a JavaScript framework?",
    "options": {
      "A": "Laravel",
      "B": "Django",
      "C": "React",
      "D": "Bootstrap"
    },
    "answer": "C"
  },
  {
    "id": 10,
    "question": "Which attribute is used in HTML to define inline styles?",
    "options": {
      "A": "class",
      "B": "style",
      "C": "css",
      "D": "font"
    },
    "answer": "B"
  }
]


export default function QuizHolder(props) {
  const [start, setStart] = useState(false);
  const [end, setEnd] = useState(false);
  const [correct, setCorrect] = useState(0);


  return (
    <QuizContext.Provider value={{ start, setStart, setEnd, end, quizData, correct, setCorrect }}>
      {props.children}
    </QuizContext.Provider>
  )
}

export { QuizContext };
